import express from 'express';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ConflictError } from '../../src/domain/errors/conflict-error.js';
import { ForbiddenError } from '../../src/domain/errors/forbidden-error.js';
import { NotFoundError } from '../../src/domain/errors/not-found-error.js';
import { UnauthenticatedError } from '../../src/domain/errors/unauthenticated-error.js';
import { ValidationError } from '../../src/domain/errors/validation-error.js';
import { errorHandler } from '../../src/presentation/middlewares/error-handler.js';
import { limitRequests } from '../../src/presentation/middlewares/limit-requests.js';

function appThatThrows(error: Error) {
  const app = express();
  app.get('/', () => {
    throw error;
  });
  app.use(errorHandler);
  return app;
}

describe('formato dos erros', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([
    [401, 'UNAUTHENTICATED', new UnauthenticatedError()],
    [401, 'INVALID_CREDENTIALS', new UnauthenticatedError('Não entrou.', 'INVALID_CREDENTIALS')],
    [403, 'FORBIDDEN', new ForbiddenError()],
    [404, 'ACCOUNT_NOT_FOUND', new NotFoundError('Sem conta.', 'ACCOUNT_NOT_FOUND')],
    [409, 'INVALID_STATUS_CHANGE', new ConflictError('Já decidido.', 'INVALID_STATUS_CHANGE')],
  ])('responde %i com o código %s', async (status, code, error) => {
    const response = await request(appThatThrows(error)).get('/');
    expect(response.status).toBe(status);
    expect(response.body).toEqual({ error: { code, message: error.message } });
  });

  it('erro de validação traz os campos', async () => {
    const fields = [{ field: 'title', message: 'Escreva um título.' }];
    const response = await request(appThatThrows(new ValidationError(fields))).get('/');
    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: { code: 'VALIDATION_ERROR', message: 'Confira os campos destacados.', fields },
    });
  });

  it('erro inesperado não mostra o detalhe interno', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const response = await request(appThatThrows(new Error('tabela secreta'))).get('/');
    expect(response.status).toBe(500);
    expect(response.body.error.code).toBe('INTERNAL_ERROR');
    expect(response.text).not.toContain('tabela secreta');
    expect(log).toHaveBeenCalledOnce();
  });
});

describe('limite de tentativas', () => {
  it('bloqueia acima do limite sem afetar outra rota', async () => {
    const app = express();
    app.get('/a', limitRequests(2), (_req, res) => res.sendStatus(204));
    app.get('/b', limitRequests(2), (_req, res) => res.sendStatus(204));
    app.use(errorHandler);

    expect((await request(app).get('/a')).status).toBe(204);
    expect((await request(app).get('/a')).status).toBe(204);

    const blocked = await request(app).get('/a');
    expect(blocked.status).toBe(429);
    expect(blocked.body.error.code).toBe('TOO_MANY_REQUESTS');
    expect(Number(blocked.headers['retry-after'])).toBeGreaterThan(0);

    expect((await request(app).get('/b')).status).toBe(204);
  });
});
