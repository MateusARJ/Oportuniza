import type { ErrorRequestHandler } from 'express';
import { AppError } from '../../domain/errors/app-error.js';

const statusByCode: Record<string, number> = {
  NOT_FOUND: 404,
};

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
    res
      .status(statusByCode[error.code] ?? 400)
      .json({ error: { code: error.code, message: error.message } });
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
