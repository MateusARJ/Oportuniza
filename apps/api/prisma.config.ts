import { existsSync } from 'node:fs';
import { defineConfig } from 'prisma/config';

if (existsSync('.env')) process.loadEnvFile('.env');

const url = process.env.DATABASE_URL;

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // Sem a URL ainda é possível gerar o client (ex.: no CI); só as migrations precisam dela.
  ...(url ? { datasource: { url } } : {}),
});
