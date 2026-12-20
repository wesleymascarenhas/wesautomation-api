import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';

describe('GET /', () => {
  it('retorna 200 com HTML informando que a aplicação está em desenvolvimento', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
    expect(res.text.toLowerCase()).toContain('em desenvolvimento');
  });

  it('é uma página em português, responsiva e autocontida', async () => {
    const res = await request(app).get('/');
    expect(res.text).toContain('lang="pt-BR"');
    expect(res.text).toContain('name="viewport"');
    expect(res.text).not.toMatch(/<script[^>]+src=/i);
    expect(res.text).not.toMatch(/<link[^>]+href=["']https?:/i);
    expect(res.text).not.toMatch(/<img[^>]+src=["']https?:/i);
  });
});

describe('/: métodos não suportados', () => {
  it('retorna 405 com Allow: GET para POST', async () => {
    const res = await request(app).post('/');
    expect(res.status).toBe(405);
    expect(res.headers.allow).toBe('GET');
  });
});

describe('rotas existentes continuam funcionando', () => {
  it('GET /notification segue retornando 200', async () => {
    const res = await request(app).get('/notification');
    expect(res.status).toBe(200);
  });
});
