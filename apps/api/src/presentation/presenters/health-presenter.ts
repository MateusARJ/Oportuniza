import type { HealthStatus } from '../../application/use-cases/check-health.js';

/** Presenter (o "V" do MVC): define o formato do JSON devolvido ao cliente. */
export function healthPresenter(health: HealthStatus) {
  return {
    status: health.status,
    checkedAt: health.checkedAt.toISOString(),
  };
}
