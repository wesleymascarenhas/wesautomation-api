import { Router, type Request, type Response } from 'express';
import { randomUUID } from 'node:crypto';

const MAX_MESSAGE_LENGTH = 500;

export const notificationRouter = Router();

notificationRouter.route('/notification')
  .get((_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  })
  .post((req: Request, res: Response) => {
    if (!req.is('application/json')) {
      res.status(415).json({ error: 'Content-Type deve ser application/json' });
      return;
    }

    const message: unknown = req.body?.message;
    if (typeof message !== 'string') {
      res.status(400).json({ error: 'Campo "message" é obrigatório e deve ser texto' });
      return;
    }

    const trimmed = message.trim();
    if (trimmed.length === 0) {
      res.status(400).json({ error: 'Campo "message" não pode ser vazio' });
      return;
    }
    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({ error: `Campo "message" deve ter no máximo ${MAX_MESSAGE_LENGTH} caracteres` });
      return;
    }

    res.status(202).json({ id: randomUUID(), receivedAt: new Date().toISOString() });
  })
  .all((_req: Request, res: Response) => {
    res.set('Allow', 'GET, POST');
    res.status(405).json({ error: 'Método não permitido' });
  });
