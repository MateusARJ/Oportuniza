import { AppError } from './app-error.js';

/** O código é definido por quem lança, como `INVALID_STATUS_CHANGE`. */
export class ConflictError extends AppError {}
