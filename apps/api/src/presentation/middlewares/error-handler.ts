import type { ErrorRequestHandler } from 'express';
import { AppError } from '../../domain/errors/app-error.js';
import { ConflictError } from '../../domain/errors/conflict-error.js';
import { ForbiddenError } from '../../domain/errors/forbidden-error.js';
import { NotFoundError } from '../../domain/errors/not-found-error.js';
import { TooManyRequestsError } from '../../domain/errors/too-many-requests-error.js';
import { UnauthenticatedError } from '../../domain/errors/unauthenticated-error.js';
import { ValidationError } from '../../domain/errors/validation-error.js';

/** O status vem da classe, porque uma rota pode usar um código mais específico. */
function appErrorStatus(error: AppError): number {
  if (error instanceof UnauthenticatedError) return 401;
  if (error instanceof ForbiddenError) return 403;
  if (error instanceof NotFoundError) return 404;
  if (error instanceof ConflictError) return 409;
  if (error instanceof TooManyRequestsError) return 429;
  return 400;
}

/** Erros do próprio Express (ex.: JSON malformado) já trazem um status 4xx. */
function clientErrorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null || !('status' in error)) return undefined;
  const { status } = error;
  return typeof status === 'number' && status >= 400 && status < 500 ? status : undefined;
}

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof AppError) {
    const { code, message } = error;
    const fields = error instanceof ValidationError ? { fields: error.fields } : {};
    res.status(appErrorStatus(error)).json({ error: { code, message, ...fields } });
    return;
  }

  const status = clientErrorStatus(error);
  if (status !== undefined) {
    res.status(status).json({ error: { code: 'BAD_REQUEST', message: 'Requisição inválida' } });
    return;
  }

  console.error(error);
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Erro interno do servidor' } });
};
