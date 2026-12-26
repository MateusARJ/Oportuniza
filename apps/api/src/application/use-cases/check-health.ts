export interface HealthStatus {
  status: 'ok';
  checkedAt: Date;
}

export class CheckHealth {
  execute(): HealthStatus {
    return { status: 'ok', checkedAt: new Date() };
  }
}
