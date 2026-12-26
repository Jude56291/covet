import { defineConfig, env } from "prisma/config";

// The Prisma 7 CLI does not read .env on its own.
try {
  process.loadEnvFile(".env");
} catch {
  // No .env file: rely on variables already in the environment.
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
