import { describe, expect, it } from 'vitest';
import { loadEnv } from '../../src/infrastructure/config/env.js';

describe('loadEnv', () => {
  it('usa valores padrão', () => {
    expect(loadEnv({})).toEqual({ NODE_ENV: 'development', PORT: 3333 });
  });

  it('rejeita porta inválida', () => {
    expect(() => loadEnv({ PORT: 'abc' })).toThrow('Variáveis de ambiente inválidas');
  });
});
