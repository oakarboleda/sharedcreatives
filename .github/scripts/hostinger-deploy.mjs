#!/usr/bin/env node
/**
 * Deploy this Next.js app to Hostinger Node.js hosting.
 *
 * Required env:
 *   HOSTINGER_API_TOKEN  – hPanel → Profile → API
 *   HOSTINGER_USERNAME   – hosting account username (e.g. u123456789)
 *   HOSTINGER_DOMAIN     – website domain (e.g. sharedcreatives.com)
 *
 * Optional:
 *   HOSTINGER_NODE_VERSION – 18 | 20 | 22 | 24 (default 22)
 *   DEPLOY_MESSAGE         – deployment history label
 */
import { mkdtempSync, readFileSync, statSync } from "node:fs"
import { rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { spawnSync } from "node:child_process"

const API = "https://developers.hostinger.com/api"
const ARCHIVE_NAME = "sharedcreatives-app.zip"

const token = required("HOSTINGER_API_TOKEN")
const username = required("HOSTINGER_USERNAME")
const domain = required("HOSTINGER_DOMAIN")
const nodeVersion = Number(process.env.HOSTINGER_NODE_VERSION || "22")
const message =
  process.env.DEPLOY_MESSAGE?.trim() ||
  (process.env.GITHUB_SHA ? `Deploy ${process.env.GITHUB_SHA.slice(0, 7)}` : null) ||
  "Deploy Shared Creatives from GitHub Actions"

function required(name) {
  const value = process.env[name]?.trim()
  if (!value) {
    throw new Error(`Missing required env var: ${name}`)
  }
  return value
}

function unwrap(payload) {
  return payload?.data ?? payload
}

async function api(path, { method = "GET", body } = {}) {
  const response = await fetch(`${API}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  const text = await response.text()
  if (!response.ok) {
    throw new Error(`${method} ${path} → ${response.status}: ${text}`)
  }

  if (!text) {
    return null
  }

  try {
    return unwrap(JSON.parse(text))
  } catch {
    return text
  }
}

function createArchive() {
  const dir = mkdtempSync(join(tmpdir(), "scc-hostinger-"))
  const archivePath = join(dir, ARCHIVE_NAME)

  const result = spawnSync(
    "zip",
    [
      "-r",
      archivePath,
      ".",
      "-x",
      "node_modules/*",
      ".git/*",
      ".next/*",
      "out/*",
      "coverage/*",
      "storybook-static/*",
      "test-results/*",
      "playwright-report/*",
      ".tmp/*",
      ".DS_Store",
      "*.pem",
      ".env",
      ".env.*",
      ".env.local",
      ".env*.local",
    ],
    { cwd: process.cwd(), stdio: "inherit" }
  )

  if (result.status !== 0) {
    throw new Error("Failed to create deployment archive with zip")
  }

  const size = statSync(archivePath).size
  const maxBytes = 50 * 1024 * 1024
  if (size > maxBytes) {
    throw new Error(`Archive is ${(size / 1024 / 1024).toFixed(1)}MB; Hostinger limit is 50MB`)
  }

  console.log(`Archive ready: ${archivePath} (${(size / 1024 / 1024).toFixed(2)} MB)`)
  return { dir, archivePath, size }
}

async function uploadArchive(archivePath, size) {
  const upload = await api("/hosting/v1/files/upload-urls", {
    method: "POST",
    body: { username, domain },
  })

  const base = String(upload.url).replace(/\/$/, "")
  const dest = `${base}/${ARCHIVE_NAME}?override=true`
  const headers = {
    "X-Auth": upload.auth_key,
    "X-Auth-Rest": upload.rest_auth_key,
    "Tus-Resumable": "1.0.0",
  }

  const create = await fetch(dest, {
    method: "POST",
    headers: {
      ...headers,
      "Upload-Length": String(size),
      "Upload-Offset": "0",
    },
  })
  if (create.status !== 201 && create.status !== 200) {
    throw new Error(`TUS create failed: ${create.status} ${await create.text()}`)
  }

  // Buffer the archive instead of streaming. Node fetch + createReadStream can
  // report 204 while Hostinger receives an empty/truncated body, which then
  // fails the Node.js build with no logs and no package.json.
  const body = readFileSync(archivePath)
  if (body.byteLength !== size) {
    throw new Error(`Archive size mismatch: expected ${size}, read ${body.byteLength}`)
  }

  const patch = await fetch(dest, {
    method: "PATCH",
    headers: {
      ...headers,
      "Content-Type": "application/offset+octet-stream",
      "Upload-Offset": "0",
      "Content-Length": String(body.byteLength),
    },
    body,
  })
  if (patch.status !== 204 && patch.status !== 200) {
    throw new Error(`TUS upload failed: ${patch.status} ${await patch.text()}`)
  }

  const offset = Number(patch.headers.get("Upload-Offset") || "0")
  if (offset !== size) {
    throw new Error(`TUS upload incomplete: Upload-Offset ${offset}, expected ${size}`)
  }

  console.log(`Uploaded ${ARCHIVE_NAME} to ${domain} (${(size / 1024 / 1024).toFixed(2)} MB)`)
}

async function startBuild() {
  const account = encodeURIComponent(username)
  const site = encodeURIComponent(domain)

  // Let Hostinger read package.json — for this app that means Next.js + `pnpm build` (`next build`).
  const detected = await api(
    `/hosting/v1/accounts/${account}/websites/${site}/nodejs/builds/settings/from-archive?archive_path=${encodeURIComponent(ARCHIVE_NAME)}`
  )

  const settings = {
    node_version: nodeVersion || detected.node_version || 22,
    app_type: detected.app_type || "next",
    root_directory: detected.root_directory || null,
    output_directory: detected.output_directory ?? ".next",
    build_script: detected.build_script || "build",
    package_manager: detected.package_manager || "pnpm",
    entry_file: detected.entry_file ?? null,
  }

  console.log("Build settings:", JSON.stringify(settings))

  const build = await api(`/hosting/v1/accounts/${account}/websites/${site}/nodejs/builds`, {
    method: "POST",
    body: {
      ...settings,
      source_type: "archive",
      source_options: {
        archive_path: ARCHIVE_NAME,
        message: message.slice(0, 500),
      },
    },
  })

  const uuid = build.uuid || build.id
  if (!uuid) {
    throw new Error(`Build started but no uuid returned: ${JSON.stringify(build)}`)
  }

  console.log(`Build started: ${uuid} (install → ${settings.package_manager} ${settings.build_script} → start)`)
  return uuid
}

async function waitForBuild(uuid) {
  const path = `/hosting/v1/accounts/${encodeURIComponent(username)}/websites/${encodeURIComponent(domain)}/nodejs/builds/${uuid}`

  for (;;) {
    const build = await api(path)
    const state = build.state || build.status
    console.log(`Build ${uuid}: ${state}`)

    if (state === "completed") {
      console.log(`Deploy completed → https://${domain}`)
      return
    }
    if (state === "failed") {
      try {
        const logs = await api(`${path}/logs`)
        console.error(JSON.stringify(logs, null, 2))
      } catch (error) {
        console.error("Could not fetch build logs:", error)
      }
      throw new Error(`Hostinger build failed (${uuid}). Check hPanel deployment logs.`)
    }

    await new Promise((resolve) => setTimeout(resolve, 15_000))
  }
}

async function main() {
  let tempDir
  try {
    const archive = createArchive()
    tempDir = archive.dir
    await uploadArchive(archive.archivePath, archive.size)
    const uuid = await startBuild()
    await waitForBuild(uuid)
  } finally {
    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true })
    }
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
