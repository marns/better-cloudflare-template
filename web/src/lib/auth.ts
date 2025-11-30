import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
  // In dev, Vite proxies /api to the edge server
  // In prod, set VITE_API_URL to your deployed edge URL
  baseURL: import.meta.env.VITE_API_URL || "",
})

export const { signIn, signUp, signOut, useSession } = authClient
