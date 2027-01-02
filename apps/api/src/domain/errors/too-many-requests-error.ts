import { AppError } from './app-error.js';

export class TooManyRequestsError extends AppError {
  constructor() {
    super('Muitas tentativas. Espere um pouco e tente de novo.', 'TOO_MANY_REQUESTS');
  }
}
