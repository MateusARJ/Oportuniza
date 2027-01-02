import type { z } from 'zod';
import { type InvalidField, ValidationError } from '../../domain/errors/validation-error.js';

/**
 * Valida body, params ou query e devolve só os campos conhecidos.
 * As mensagens ficam no schema. A genérica evita que um texto em inglês do Zod chegue à tela.
 */
export function parseInput<Schema extends z.ZodObject>(
  schema: Schema,
  input: unknown,
): z.output<Schema> {
  // Sem body, o Express entrega undefined. O objeto vazio faz cada campo obrigatório ser apontado.
  const result = schema.safeParse(input ?? {}, { error: () => 'Confira este campo.' });
  if (result.success) return result.data;

  const messageByField = new Map<string, string>();
  for (const issue of result.error.issues) {
    const field = issue.path.join('.') || 'body';
    if (!messageByField.has(field)) messageByField.set(field, issue.message);
  }
  const fields: InvalidField[] = [...messageByField].map(([field, message]) => ({
    field,
    message,
  }));
  throw new ValidationError(fields);
}
