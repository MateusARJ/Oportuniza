import { AppError } from './app-error.js';

export class UnauthenticatedError extends AppError {
  constructor(message = 'Entre na sua conta para continuar.', code = 'UNAUTHENTICATED') {
    super(message, code);
  }
}
