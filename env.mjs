import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

// Declare each variable the app reads in `server` or `client` with a zod schema, and map it in
// `runtimeEnv`. See https://env.t3.gg/docs/nextjs
export const env = createEnv({
  server: {
    NEW_RELIC_LICENSE_KEY: z.string().min(1).optional(),
    NEW_RELIC_APP_NAME: z.string().min(1).optional(),
    NEW_RELIC_LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]).optional(),
    NEXT_RUNTIME: z.enum(["nodejs", "edge"]).optional(),
  },
  client: {},
  runtimeEnv: {
    NEW_RELIC_LICENSE_KEY: process.env.NEW_RELIC_LICENSE_KEY,
    NEW_RELIC_APP_NAME: process.env.NEW_RELIC_APP_NAME,
    NEW_RELIC_LOG_LEVEL: process.env.NEW_RELIC_LOG_LEVEL,
    NEXT_RUNTIME: process.env.NEXT_RUNTIME,
  },
  emptyStringAsUndefined: true,
})
