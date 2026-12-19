# Tasks: Endpoint de Notificação

**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Fase 1: Setup
- [x] T001 Criar `package.json` com scripts `dev`, `build`, `start`, `test`
- [x] T002 Criar `tsconfig.json` com `strict: true` e saída em `dist/`
- [x] T003 Criar `.gitignore` (node_modules, dist, .env)
- [x] T004 Instalar dependências: express; dev: typescript, vitest, supertest, @types/express, @types/supertest, tsx

## Fase 2: Testes (test-first, devem falhar antes da implementação)
- [x] T005 [US1] Escrever teste: `GET /notification` retorna 200 e `{ "status": "ok" }` em `tests/notification.test.ts`
- [x] T006 [US2] Escrever testes: `POST /notification` válido retorna 202 com `id` e `receivedAt`
- [x] T007 [US2] Escrever testes: `POST` sem `message`, vazio, com espaços apenas, e com mais de 500 caracteres retorna 400 com `error`
- [x] T008 [US2] Escrever teste: JSON malformado retorna 400
- [x] T009 [US2] Escrever teste: `Content-Type` não JSON retorna 415
- [x] T010 Escrever testes de borda: rota inexistente retorna 404; método `PUT /notification` retorna 405

## Fase 3: Implementação
- [x] T011 Criar `src/app.ts` com Express, `express.json()` e middleware de erro central (FR-006)
- [x] T012 Criar `src/routes/notification.ts` com `GET` (FR-001) e `POST` (FR-002, FR-003, FR-004)
- [x] T013 Criar `src/server.ts` com `app.listen(process.env.PORT ?? 3000)`
- [x] T014 Executar `npm test` e confirmar que todos os testes passam

## Fase 4: Polimento
- [x] T015 Executar `npm run build` e confirmar ausência de erros de tipo
- [x] T016 Criar `README.md` com como rodar, testar e as rotas disponíveis

## Dependências
- T001–T004 antes de tudo.
- T005–T010 antes de T011–T013 (test-first).
- T014 depende de T011–T013.
