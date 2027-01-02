import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import { TooManyRequestsError } from '../../domain/errors/too-many-requests-error.js';

/** Limita as requisições por IP. Chame uma vez para cada rota: cada chamada tem a sua contagem. */
export function limitRequests(maxPerMinute: number): RequestHandler {
  return rateLimit({
    windowMs: 60_000,
    limit: maxPerMinute,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, _res, next) => next(new TooManyRequestsError()),
  });
}
