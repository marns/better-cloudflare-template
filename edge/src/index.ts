import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { createAuth, type AuthEnv } from './lib/auth'

type Bindings = {
  DB: D1Database
  ASSETS: Fetcher
  GOOGLE_CLIENT_ID?: string
  GOOGLE_CLIENT_SECRET?: string
  TRUSTED_ORIGINS?: string
  APP_URL?: string
}

const app = new Hono<{ Bindings: Bindings }>()

// CORS for all API routes
app.use('/api/*', (c, next) => {
  const origins = c.env.TRUSTED_ORIGINS
    ? c.env.TRUSTED_ORIGINS.split(',').map((o) => o.trim())
    : []

  return cors({
    origin: origins,
    credentials: true,
  })(c, next)
})

// Better Auth routes
app.on(['GET', 'POST'], '/api/auth/*', (c) => {
  const authEnv: AuthEnv = {
    GOOGLE_CLIENT_ID: c.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: c.env.GOOGLE_CLIENT_SECRET,
    TRUSTED_ORIGINS: c.env.TRUSTED_ORIGINS,
    APP_URL: c.env.APP_URL,
  }
  const auth = createAuth(c.env.DB, authEnv)
  return auth.handler(c.req.raw)
})

// Serve static assets for all non-API routes (production only)
app.get('*', (c) => {
  if (c.env.ASSETS) {
    return c.env.ASSETS.fetch(c.req.raw)
  }
  return c.text('Not found', 404)
})

export default app
