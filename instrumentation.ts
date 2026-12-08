import { env } from "@/env.mjs"

export async function register() {
  // New Relic only instruments the Node.js runtime, not the Edge runtime.
  if (env.NEXT_RUNTIME !== "nodejs") {
    return
  }

  if (!env.NEW_RELIC_LICENSE_KEY) {
    return
  }

  // Keep the agent out of webpack/Turbopack graphs. Bundling it pulls in
  // subscribers/* via a dynamic require (including README.md) and native deps.
  await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ "newrelic")
}
