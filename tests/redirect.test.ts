import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';

describe('POST /redirect', () => {
  it('retorna 200 com status ok quando não há corpo', async () => {
    const res = await request(app).post('/redirect');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('retorna 200 com JSON válido no corpo', async () => {
    const res = await request(app).post('/redirect').send({ qualquer: 'coisa' });
    expect(res.status).toBe(200);
  });

  it('retorna 200 mesmo com JSON malformado no corpo (corpo é ignorado)', async () => {
    const res = await request(app)
      .post('/redirect')
      .set('Content-Type', 'application/json')
      .send('{"x": ');
    expect(res.status).toBe(200);
  });

  it('responde em menos de 500 ms', async () => {
    const inicio = performance.now();
    const res = await request(app).post('/redirect').send({ a: 1 });
    const duracao = performance.now() - inicio;
    expect(res.status).toBe(200);
    expect(duracao).toBeLessThan(500);
  });
});

describe('/redirect: métodos não suportados', () => {
  it('retorna 405 com Allow: POST para GET', async () => {
    const res = await request(app).get('/redirect');
    expect(res.status).toBe(405);
    expect(res.headers.allow).toBe('POST');
  });
});
