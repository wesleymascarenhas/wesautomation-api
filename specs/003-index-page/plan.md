# Plano de Implementação: Página inicial (index)

**Spec**: [spec.md](./spec.md)

## Abordagem
- Novo router `src/routes/index.ts` com `GET /` servindo HTML inline (constante `INDEX_HTML`) e `405` para os demais métodos.
- Montar em `src/app.ts` junto dos demais routers. Como não lê corpo, pode ficar antes de `express.json()`, como `/redirect`.
- HTML inline evita depender de arquivos estáticos no Docker (`Dockerfile`/`.dockerignore`).

## Arquivos
- `src/routes/index.ts` (novo)
- `src/app.ts` (montagem)
- `tests/index.test.ts` (novo)
- `README.md` (tabela de rotas)
- `specs/003-index-page/*` e `.specify/feature.json` (artefatos SDD)

## Validação
- `npm test` e `npm run build` locais.
- Smoke local com `node dist/server.js`: `GET /` → 200 HTML.
- CI do PR para `develop`; após deploy, `curl -i https://www.wesautomation.com.br/`.
