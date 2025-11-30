# Edge (API Server)

Cloudflare Workers backend with Hono, Better Auth, and Drizzle ORM.

## Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

#### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TRUSTED_ORIGINS` | Comma-separated list of allowed origins (e.g., `http://localhost:5173`) | Yes |
| `APP_URL` | The URL where this API is hosted (e.g., `http://localhost:8787`) | Yes |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | For Google login |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | For Google login |

### 3. Set up the database

Generate and apply migrations:

```bash
pnpm run db:generate
pnpm run db:migrate:local
```

### 4. Run the dev server

```bash
pnpm run dev
```

## Production Deployment

### Set secrets

```bash
wrangler secret put TRUSTED_ORIGINS
wrangler secret put APP_URL
wrangler secret put GOOGLE_CLIENT_ID
wrangler secret put GOOGLE_CLIENT_SECRET
```

### Deploy

```bash
pnpm run deploy
```

### Apply migrations to production

```bash
pnpm run db:migrate:remote
```

## Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start local dev server |
| `build` | Build for production |
| `deploy` | Build and deploy to Cloudflare |
| `db:generate` | Generate Drizzle migrations |
| `db:migrate:local` | Apply migrations locally |
| `db:migrate:remote` | Apply migrations to production |
| `cf-typegen` | Generate TypeScript types from wrangler config |
