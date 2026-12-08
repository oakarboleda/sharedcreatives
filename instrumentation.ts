import { env } from "@/env.mjs"

export async function register() {
  // New Relic only instruments the Node.js runtime, not the Edge runtime.
  if (env.NEXT_RUNTIME !== "nodejs") {
    return
  }

  if (!env.NEW_RELIC_LICENSE_KEY) {
    return
  }

  await import("newrelic")
}
