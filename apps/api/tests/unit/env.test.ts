import { describe, expect, it } from 'vitest';
import { loadEnv } from '../../src/infrastructure/config/env.js';

describe('loadEnv', () => {
  it('usa valores padrão', () => {
    expect(loadEnv({})).toEqual({
      NODE_ENV: 'development',
      PORT: 3333,
      WEB_ORIGINS: ['http://localhost:5173'],
    });
  });

  it('rejeita porta inválida', () => {
    expect(() => loadEnv({ PORT: 'abc' })).toThrow('Variáveis de ambiente inválidas');
  });

  it('separa as origens por vírgula', () => {
    const env = loadEnv({ WEB_ORIGINS: 'https://exemplo.com.br, https://www.exemplo.com.br' });
    expect(env.WEB_ORIGINS).toEqual(['https://exemplo.com.br', 'https://www.exemplo.com.br']);
  });

  it.each(['*', '', 'exemplo.com.br', 'https://exemplo.com.br/'])(
    'rejeita a origem inválida "%s"',
    (origin) => {
      expect(() => loadEnv({ WEB_ORIGINS: origin })).toThrow('WEB_ORIGINS');
    },
  );

  it('exige as origens em produção', () => {
    expect(() => loadEnv({ NODE_ENV: 'production' })).toThrow('WEB_ORIGINS');
  });
});
