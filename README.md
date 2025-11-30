# Tootsuite

A full-stack app with React frontend and Cloudflare Workers backend.

## Structure

```
├── web/      # React + Vite frontend
├── edge/     # Hono + Cloudflare Workers API
└── package.json  # Monorepo scripts
```

## Quick Start

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure the edge server

```bash
cp edge/.env.example edge/.env
```

See [edge/README.md](edge/README.md) for environment variable details.

### 3. Set up the database

```bash
pnpm db:generate
pnpm db:migrate:local
```

### 4. Start development

```bash
pnpm dev
```

This runs both servers concurrently:
- **Web**: http://localhost:5173
- **Edge**: http://localhost:8787

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Run both servers in development |
| `pnpm build` | Build both packages |
| `pnpm db:generate` | Generate database migrations |
| `pnpm db:migrate:local` | Apply migrations locally |
| `pnpm db:migrate:remote` | Apply migrations to production |
| `pnpm deploy` | Deploy edge to Cloudflare Workers |
