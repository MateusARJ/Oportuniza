import type { RequestHandler } from 'express';
import { NotFoundError } from '../../domain/errors/not-found-error.js';

export const notFound: RequestHandler = (req) => {
  throw new NotFoundError(`Rota não encontrada: ${req.method} ${req.path}`);
};
