import { type NextConfig } from "next"
import { createRequire } from "node:module"

// Importing env validates environment variables at build and start time.
import "./env.mjs"

const require = createRequire(import.meta.url)
const nrExternals = require("newrelic/load-externals") as (config: {
  target?: string | string[]
  externals?: unknown
}) => void

const config: NextConfig = {
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
  // Keep the New Relic agent out of the server component bundle.
  serverExternalPackages: ["newrelic", "@newrelic/security-agent"],
  // Hostinger build servers block Turbopack's PostCSS child-process IPC;
  // worker threads avoid that path when Turbopack is used (e.g. local `next` `dev`).
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  webpack: (webpackConfig, { isServer }) => {
    if (isServer) {
      nrExternals(webpackConfig)
      // Agent must stay external: its subscribers folder is loaded via dynamic require.
      const prev = webpackConfig.externals
      webpackConfig.externals = [
        ...(Array.isArray(prev) ? prev : prev ? [prev] : []),
        "newrelic",
        "@newrelic/security-agent",
      ]
    }
    return webpackConfig
  },
  rewrites: async () => [
    { source: "/healthz", destination: "/api/health" },
    { source: "/api/healthz", destination: "/api/health" },
    { source: "/health", destination: "/api/health" },
    { source: "/ping", destination: "/api/health" },
  ],
  // Demo notes feature from the starter; keep it out of the public marketing surface.
  redirects: async () => [{ source: "/notes", destination: "/", permanent: false }],
}

export default config
