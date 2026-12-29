import { z } from 'zod';

function isWebOrigin(value: string): boolean {
  return /^https?:/.test(value) && URL.canParse(value) && new URL(value).origin === value;
}

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(3333),
    WEB_ORIGINS: z
      .string()
      .transform((value) => value.split(',').map((origin) => origin.trim()))
      .refine((origins) => origins.every(isWebOrigin), {
        error: 'Use endereços como https://exemplo.com.br, sem barra no fim, separados por vírgula',
      })
      .optional(),
    // Torne obrigatória quando a primeira rota usar o banco.
    DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }).optional(),
  })
  .refine((env) => env.NODE_ENV !== 'production' || env.WEB_ORIGINS !== undefined, {
    path: ['WEB_ORIGINS'],
    error: 'Obrigatória em produção',
  })
  .transform((env) => ({ ...env, WEB_ORIGINS: env.WEB_ORIGINS ?? ['http://localhost:5173'] }));

export type Env = z.infer<typeof envSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    throw new Error(`Variáveis de ambiente inválidas:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
