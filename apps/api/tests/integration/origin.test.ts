import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/main/app.js';

const site = 'https://exemplo.com.br';
const otherSite = 'https://outro.example';

describe('origem da requisição', () => {
  const app = createApp({ webOrigins: [site] });

  it('aceita alteração vinda do site', async () => {
    // A rota não existe: o 404 mostra que a requisição passou pela conferência.
    const response = await request(app).post('/api/inexistente').set('Origin', site);
    expect(response.status).toBe(404);
  });

  it.each(['post', 'put', 'patch', 'delete'] as const)(
    'recusa %s de outra origem ou sem origem',
    async (method) => {
      const fromOther = await request(app)[method]('/api/health').set('Origin', otherSite);
      const withoutOrigin = await request(app)[method]('/api/health');
      for (const response of [fromOther, withoutOrigin]) {
        expect(response.status).toBe(403);
        expect(response.body.error.code).toBe('FORBIDDEN');
      }
    },
  );

  it('recusa antes de ler o body', async () => {
    const response = await request(app)
      .post('/api/health')
      .set('Origin', otherSite)
      .set('Content-Type', 'application/json')
      .send('{invalido');
    expect(response.status).toBe(403);
  });

  it('leitura não exige origem', async () => {
    expect((await request(app).get('/api/health')).status).toBe(200);
  });

  it('o CORS libera só o site, com cookies', async () => {
    const allowed = await request(app)
      .options('/api/health')
      .set('Origin', site)
      .set('Access-Control-Request-Method', 'POST');
    expect(allowed.status).toBe(204);
    expect(allowed.headers['access-control-allow-origin']).toBe(site);
    expect(allowed.headers['access-control-allow-credentials']).toBe('true');

    const denied = await request(app).get('/api/health').set('Origin', otherSite);
    expect(denied.headers['access-control-allow-origin']).toBeUndefined();
  });
});
