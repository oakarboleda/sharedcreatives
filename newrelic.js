"use strict"

/**
 * New Relic Node APM config for Next.js App Router (Hybrid Agent).
 * License key and app name come from environment variables — never commit secrets.
 * Agent is disabled when NEW_RELIC_LICENSE_KEY is unset (local/dev default).
 *
 * @see https://docs.newrelic.com/docs/apm/agents/nodejs-agent/extend-your-instrumentation/nextjs-instrumentation/
 */
exports.config = {
  app_name: [process.env.NEW_RELIC_APP_NAME || "Shared Creatives"],
  license_key: process.env.NEW_RELIC_LICENSE_KEY || "",
  agent_enabled: Boolean(process.env.NEW_RELIC_LICENSE_KEY),
  logging: {
    level: process.env.NEW_RELIC_LOG_LEVEL || "info",
  },
  allow_all_headers: true,
  attributes: {
    exclude: [
      "request.headers.cookie",
      "request.headers.authorization",
      "request.headers.proxyAuthorization",
      "request.headers.setCookie*",
      "request.headers.x*",
      "response.headers.cookie",
      "response.headers.authorization",
      "response.headers.proxyAuthorization",
      "response.headers.setCookie*",
      "response.headers.x*",
    ],
  },
  // Hybrid Agent: use Next.js native OpenTelemetry spans; disable conflicting Node instrumentations.
  opentelemetry: {
    enabled: true,
  },
  instrumentation: {
    next: {
      enabled: false,
    },
    http: {
      enabled: false,
    },
    undici: {
      enabled: false,
    },
  },
}
