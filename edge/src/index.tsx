import { Hono } from 'hono'
import { renderer } from './renderer'
import { createAuth } from './lib/auth'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

app.use(renderer)

app.on(['GET', 'POST'], '/api/auth/**', (c) => {
  const auth = createAuth(c.env.DB)
  return auth.handler(c.req.raw)
})

app.get('/', (c) => {
  return c.render(<h1>Hello!</h1>)
})

export default app
