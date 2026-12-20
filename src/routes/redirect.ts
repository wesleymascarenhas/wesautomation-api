import { Router, type Request, type Response } from 'express';

export const redirectRouter = Router();

// O corpo da requisição é ignorado: a rota não lê nem valida dados.
// Não há express.json() antes deste router (ver app.ts), então um corpo malformado não gera 400.
redirectRouter.route('/redirect')
  .post((_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  })
  .all((_req: Request, res: Response) => {
    res.set('Allow', 'POST');
    res.status(405).json({ error: 'Método não permitido' });
  });
