import cors from 'cors';
import express, { type Express } from 'express';
import { checkOrigin } from '../presentation/middlewares/check-origin.js';
import { errorHandler } from '../presentation/middlewares/error-handler.js';
import { notFound } from '../presentation/middlewares/not-found.js';
import { createRoutes } from './routes.js';

export interface AppOptions {
  webOrigins: string[];
}

export function createApp({ webOrigins }: AppOptions): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: webOrigins, credentials: true, exposedHeaders: ['Retry-After'] }));
  app.use(checkOrigin(webOrigins));
  app.use(express.json());
  app.use('/api', createRoutes());
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
