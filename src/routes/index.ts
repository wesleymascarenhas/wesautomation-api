import { Router, type Request, type Response } from 'express';

// Página autocontida: CSS inline, sem scripts, fontes ou imagens externas.
const INDEX_HTML = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>wesautomation · Em desenvolvimento</title>
  <style>
    :root { color-scheme: light dark; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: #f5f7fb;
      color: #1d2433;
      padding: 24px;
      box-sizing: border-box;
    }
    main {
      max-width: 520px;
      text-align: center;
      background: #ffffff;
      border-radius: 16px;
      padding: 40px 32px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
    }
    .badge {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #7a4b00;
      background: #fff1d6;
      border-radius: 999px;
      padding: 6px 12px;
      margin-bottom: 16px;
    }
    h1 { font-size: 1.75rem; margin: 0 0 12px; }
    p { line-height: 1.6; margin: 0 0 12px; color: #4a5568; }
    footer { margin-top: 24px; font-size: 0.85rem; color: #8a94a6; }
    @media (prefers-color-scheme: dark) {
      body { background: #0f1420; color: #e6e9f2; }
      main { background: #182032; box-shadow: none; }
      p { color: #b8c0d0; }
      footer { color: #7d8799; }
      .badge { color: #ffd591; background: #3a2c12; }
    }
  </style>
</head>
<body>
  <main>
    <span class="badge">Em desenvolvimento</span>
    <h1>Estamos construindo algo novo</h1>
    <p>Esta aplicação ainda está em desenvolvimento. Em breve, novidades por aqui.</p>
    <p>Obrigado pela visita e pela paciência.</p>
    <footer>wesautomation</footer>
  </main>
</body>
</html>
`;

export const indexRouter = Router();

indexRouter.route('/')
  .get((_req: Request, res: Response) => {
    res.status(200).type('html').send(INDEX_HTML);
  })
  .all((_req: Request, res: Response) => {
    res.set('Allow', 'GET');
    res.status(405).json({ error: 'Método não permitido' });
  });
