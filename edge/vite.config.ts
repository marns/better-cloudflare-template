import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [
    cloudflare({
      configPath: mode === 'production' ? './wrangler.remote.jsonc' : './wrangler.local.jsonc',
    }),
  ],
  server: {
    port: 8787,
    strictPort: true,
  },
}))
