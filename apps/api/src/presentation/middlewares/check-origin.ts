import type { RequestHandler } from 'express';
import { ForbiddenError } from '../../domain/errors/forbidden-error.js';

const readOnlyMethods = ['GET', 'HEAD', 'OPTIONS'];

/** Impede que outro site use o cookie da pessoa para alterar dados (CSRF, API-10). */
export function checkOrigin(allowedOrigins: string[]): RequestHandler {
  return (req, _res, next) => {
    const { origin } = req.headers;
    const isAllowed = origin !== undefined && allowedOrigins.includes(origin);
    if (!readOnlyMethods.includes(req.method) && !isAllowed) {
      throw new ForbiddenError('Esta ação só pode ser feita pelo site do Empreitou.');
    }
    next();
  };
}
