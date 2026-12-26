import { Router } from 'express';
import { CheckHealth } from '../application/use-cases/check-health.js';
import { HealthController } from '../presentation/controllers/health-controller.js';
import { healthRoutes } from '../presentation/routes/health-routes.js';

/** Composição: único lugar onde as dependências concretas são ligadas. */
export function createRoutes(): Router {
  const router = Router();
  router.use('/health', healthRoutes(new HealthController(new CheckHealth())));
  return router;
}
