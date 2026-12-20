import express, { type NextFunction, type Request, type Response } from 'express';
import { notificationRouter } from './routes/notification.js';
import { redirectRouter } from './routes/redirect.js';

export const app = express();

// /redirect fica antes de express.json(): não parseia o corpo, para responder 200 sempre.
app.use(redirectRouter);

app.use(express.json());
app.use(notificationRouter);

// Tratamento central de erros (ex.: JSON malformado vindo do express.json)
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = (err as { status?: number }).status;
  if (status && status >= 400 && status < 500) {
    res.status(status).json({ error: 'Requisição inválida' });
    return;
  }
  console.error(err);
  res.status(500).json({ error: 'Erro interno' });
});
