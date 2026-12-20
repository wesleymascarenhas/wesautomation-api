# Tasks: Endpoint /redirect

**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Fase 1: Testes (test-first)
- [x] T001 [US1] Escrever teste: `POST /redirect` sem corpo retorna 200 e `{ "status": "ok" }` em `tests/redirect.test.ts`
- [x] T002 [US1] Escrever teste: `POST /redirect` com JSON válido e com JSON malformado retorna 200
- [x] T003 [US1] Escrever teste: `POST /redirect` responde em menos de 500 ms
- [x] T004 Escrever teste: `GET /redirect` retorna 405 com `Allow: POST`
- [x] T005 Confirmar que os testes falham antes da implementação

## Fase 2: Implementação
- [x] T006 Criar `src/routes/redirect.ts` (FR-001, FR-004)
- [x] T007 Montar o router em `src/app.ts` antes de `express.json()` (FR-003)
- [x] T008 Executar `npm test` e confirmar que todos passam

## Fase 3: Polimento
- [x] T009 Executar `npm run build`
- [x] T010 Atualizar a tabela de rotas no `README.md`

## Dependências
- T001–T004 antes de T006–T007 (test-first).
- T008 depende de T006–T007.
