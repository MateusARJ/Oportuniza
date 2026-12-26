import { z } from 'zod';
import type { HealthStatus } from '../../application/use-cases/check-health.js';

const healthResponseSchema = z.object({
  status: z.literal('ok'),
  checkedAt: z.iso.datetime(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

/** Presenter (o "V" do MVC): define e valida o JSON devolvido ao cliente. */
export function healthPresenter(health: HealthStatus): HealthResponse {
  return healthResponseSchema.parse({
    status: health.status,
    checkedAt: health.checkedAt.toISOString(),
  });
}
