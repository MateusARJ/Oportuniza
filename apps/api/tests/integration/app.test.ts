import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/main/app.js';

describe('API', () => {
  const app = createApp({ webOrigins: ['http://localhost:5173'] });

  it('GET /api/health responde ok', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok', checkedAt: expect.any(String) });
  });

  it('rota inexistente responde 404 no formato padrão', async () => {
    const response = await request(app).get('/api/inexistente');
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('NOT_FOUND');
  });

  it('JSON malformado responde 400', async () => {
    const response = await request(app)
      .post('/api/health')
      .set('Origin', 'http://localhost:5173')
      .set('Content-Type', 'application/json')
      .send('{invalido');
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('BAD_REQUEST');
  });
});
