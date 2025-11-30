import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "../db/schema";

export interface AuthEnv {
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  TRUSTED_ORIGINS?: string; // Comma-separated list of origins
  APP_URL?: string;
}

export function createAuth(db: D1Database, env: AuthEnv) {
  const drizzleDb = drizzle(db, { schema });

  const trustedOrigins = env.TRUSTED_ORIGINS
    ? env.TRUSTED_ORIGINS.split(",").map((o) => o.trim())
    : [];

  return betterAuth({
    baseURL: env.APP_URL,
    database: drizzleAdapter(drizzleDb, {
      provider: "sqlite",
    }),
    trustedOrigins,
    emailAndPassword: {
      enabled: true,
    },
    socialProviders: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID || "",
        clientSecret: env.GOOGLE_CLIENT_SECRET || "",
      },
    },
  });
}

export type Auth = ReturnType<typeof createAuth>;
