import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';

describe('GET /notification', () => {
  it('retorna 200 com status ok', async () => {
    const res = await request(app).get('/notification');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('POST /notification', () => {
  it('aceita mensagem válida com 202, id e receivedAt', async () => {
    const res = await request(app)
      .post('/notification')
      .send({ message: 'olá' });
    expect(res.status).toBe(202);
    expect(typeof res.body.id).toBe('string');
    expect(res.body.id.length).toBeGreaterThan(0);
    expect(new Date(res.body.receivedAt).toISOString()).toBe(res.body.receivedAt);
  });

  it('gera ids diferentes para requisições diferentes', async () => {
    const a = await request(app).post('/notification').send({ message: 'a' });
    const b = await request(app).post('/notification').send({ message: 'b' });
    expect(a.body.id).not.toBe(b.body.id);
  });

  it('retorna 400 quando message está ausente', async () => {
    const res = await request(app).post('/notification').send({});
    expect(res.status).toBe(400);
    expect(typeof res.body.error).toBe('string');
  });

  it('retorna 400 quando message é vazio ou só espaços', async () => {
    const vazio = await request(app).post('/notification').send({ message: '' });
    const espacos = await request(app).post('/notification').send({ message: '   ' });
    expect(vazio.status).toBe(400);
    expect(espacos.status).toBe(400);
  });

  it('retorna 400 quando message passa de 500 caracteres', async () => {
    const res = await request(app)
      .post('/notification')
      .send({ message: 'x'.repeat(501) });
    expect(res.status).toBe(400);
  });

  it('aceita message com exatamente 500 caracteres', async () => {
    const res = await request(app)
      .post('/notification')
      .send({ message: 'x'.repeat(500) });
    expect(res.status).toBe(202);
  });

  it('retorna 400 quando o JSON é malformado', async () => {
    const res = await request(app)
      .post('/notification')
      .set('Content-Type', 'application/json')
      .send('{"message": ');
    expect(res.status).toBe(400);
  });

  it('retorna 415 quando o Content-Type não é JSON', async () => {
    const res = await request(app)
      .post('/notification')
      .set('Content-Type', 'text/plain')
      .send('olá');
    expect(res.status).toBe(415);
  });
});

describe('bordas', () => {
  it('retorna 404 para rota inexistente', async () => {
    const res = await request(app).get('/inexistente');
    expect(res.status).toBe(404);
  });

  it('retorna 405 para método não suportado em /notification', async () => {
    const res = await request(app).put('/notification').send({ message: 'x' });
    expect(res.status).toBe(405);
  });
});
