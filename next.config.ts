import { type NextConfig } from "next"

// Importing env validates environment variables at build and start time.
import "./env.mjs"

const config: NextConfig = {
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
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
