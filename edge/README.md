# Edge (API Server)

Cloudflare Worker backend with Hono, Better Auth, and Drizzle ORM.

## Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Set up the local database

Generate and apply migrations to the local SQLite database:

```bash
pnpm run db:generate
pnpm run db:migrate:local
```

### 3. Run the dev server

```bash
pnpm run dev
```

Default environment variables are configured in `wrangler.local.jsonc`.

To set local secrets (e.g., for Google OAuth), create a `.env` file:

```bash
cp .env.example .env
```

## Production Deployment

### 1. Create the Wrangler config

```bash
cp wrangler.remote.example.jsonc wrangler.remote.jsonc
```

And set your worker name.

### 2. Create the D1 database

```bash
wrangler d1 create <your-database-name>
```

Copy the `database_id` from the output into `wrangler.remote.jsonc`, and update the other values (`name`, `database_name`, `TRUSTED_ORIGINS`, `APP_URL`).

### 3. Set secrets

In production, Better Auth requires `BETTER_AUTH_SECRET` to be set.

You can use `openssl rand -base64 32` to generate one. Then copy and set it:

```bash
wrangler secret put BETTER_AUTH_SECRET --config wrangler.remote.jsonc
```

For Sign in with Google (optional), set your client ID and secret securely:

```bash
wrangler secret put GOOGLE_CLIENT_ID --config wrangler.remote.jsonc
wrangler secret put GOOGLE_CLIENT_SECRET --config wrangler.remote.jsonc
```

### 4. Apply migrations to production

```bash
pnpm run db:migrate:remote
```

### 5. Deploy

```bash
pnpm run deploy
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
