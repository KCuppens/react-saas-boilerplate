import { z } from 'zod'

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().url().default('http://localhost:3000/api'),
  VITE_APP_NAME: z.string().default('React SaaS Boilerplate'),
  VITE_FEATURE_TAILWIND: z.string().default('true').transform(val => val === 'true'),
  VITE_FEATURE_SHADCN: z.string().default('false').transform(val => val === 'true'),
  VITE_FEATURE_I18N: z.string().default('false').transform(val => val === 'true'),
  VITE_FEATURE_OPENAPI: z.string().default('false').transform(val => val === 'true'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
})

type EnvConfig = z.infer<typeof envSchema>

function validateEnv(): EnvConfig {
  const parsed = envSchema.safeParse({
    ...import.meta.env,
    NODE_ENV: import.meta.env.MODE,
  })

  if (!parsed.success) {
    console.error('Invalid environment variables:', parsed.error.format())
    if (import.meta.env.PROD) {
      throw new Error('Invalid environment configuration')
    }
    return envSchema.parse({})
  }

  return parsed.data
}

export const config = validateEnv()

export const features = {
  tailwind: config.VITE_FEATURE_TAILWIND,
  shadcn: config.VITE_FEATURE_SHADCN,
  i18n: config.VITE_FEATURE_I18N,
  openapi: config.VITE_FEATURE_OPENAPI,
} as const