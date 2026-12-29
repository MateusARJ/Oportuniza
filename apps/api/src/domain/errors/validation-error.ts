import { AppError } from './app-error.js';

export interface InvalidField {
  field: string;
  message: string;
}

export class ValidationError extends AppError {
  constructor(public readonly fields: InvalidField[]) {
    super('Confira os campos destacados.', 'VALIDATION_ERROR');
  }
}
