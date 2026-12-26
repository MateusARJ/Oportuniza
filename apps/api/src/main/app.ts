import express, { type Express } from 'express';
import { errorHandler } from '../presentation/middlewares/error-handler.js';
import { notFound } from '../presentation/middlewares/not-found.js';
import { createRoutes } from './routes.js';

export function createApp(): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());
  app.use('/api', createRoutes());
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
