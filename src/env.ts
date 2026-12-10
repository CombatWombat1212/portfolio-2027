import { createEnv } from '@t3-oss/env-nextjs'
import * as z from 'zod'

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().regex(/^mongodb(\+srv)?:\/\//, 'Must be a MongoDB connection string'),
    PAYLOAD_SECRET: z.string().min(1),
    PREVIEW_SECRET: z.string().min(1),
    CRON_SECRET: z.string().min(1).optional(),
    R2_BUCKET: z.string().min(1),
    R2_ENDPOINT: z.url(),
    R2_ACCESS_KEY_ID: z.string().min(1),
    R2_SECRET_ACCESS_KEY: z.string().min(1),
    R2_PUBLIC_URL: z.url().refine((url) => !url.endsWith('/'), 'Remove the trailing slash'),
    VERCEL_PROJECT_PRODUCTION_URL: z.string().min(1).optional(),
  },
  client: {
    // Site URL, no trailing slash. Optional on Vercel (falls back to VERCEL_PROJECT_PRODUCTION_URL)
    NEXT_PUBLIC_SERVER_URL: z.url().optional(),
  },
  // Next.js >= 13.4.4: only client variables need to be listed here
  experimental__runtimeEnv: {
    NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
  },
  // Treat `FOO=` in .env as missing rather than as an empty string
  emptyStringAsUndefined: true,
})
