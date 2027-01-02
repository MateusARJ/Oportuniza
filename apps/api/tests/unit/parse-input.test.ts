import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { ValidationError } from '../../src/domain/errors/validation-error.js';
import { parseInput } from '../../src/presentation/validators/parse-input.js';

const schema = z.object({
  title: z.string('Escreva um título.').min(5, 'Escreva um título com pelo menos 5 letras.'),
  page: z.number(),
});

function fieldsOf(input: unknown) {
  try {
    parseInput(schema, input);
  } catch (error) {
    if (error instanceof ValidationError) return error.fields;
    throw error;
  }
  throw new Error('A entrada deveria ser recusada');
}

describe('parseInput', () => {
  it('descarta campo desconhecido', () => {
    const input = { title: 'Pintura', page: 1, status: 'approved' };
    expect(parseInput(schema, input)).toEqual({ title: 'Pintura', page: 1 });
  });

  it('aponta todos os campos inválidos e nunca mostra o texto do Zod', () => {
    expect(fieldsOf({ title: 'Oi', page: 'x' })).toEqual([
      { field: 'title', message: 'Escreva um título com pelo menos 5 letras.' },
      { field: 'page', message: 'Confira este campo.' },
    ]);
  });

  it('sem body, aponta os campos obrigatórios', () => {
    expect(fieldsOf(undefined).map(({ field }) => field)).toEqual(['title', 'page']);
  });

  it('body que não é um objeto também é erro de validação', () => {
    expect(fieldsOf([])).toEqual([{ field: 'body', message: 'Confira este campo.' }]);
  });

  it('devolve uma mensagem só por campo', () => {
    const strict = z.object({ code: z.string().min(5, 'Curto.').regex(/^\d+$/, 'Só números.') });
    expect(() => parseInput(strict, { code: 'a' })).toThrow(
      expect.objectContaining({ fields: [{ field: 'code', message: 'Curto.' }] }),
    );
  });
});
