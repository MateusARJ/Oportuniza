import type { Request, Response } from 'express';
import type { CheckHealth } from '../../application/use-cases/check-health.js';
import { healthPresenter } from '../presenters/health-presenter.js';

export class HealthController {
  constructor(private readonly checkHealth: CheckHealth) {}

  show = (_req: Request, res: Response): void => {
    res.json(healthPresenter(this.checkHealth.execute()));
  };
}
