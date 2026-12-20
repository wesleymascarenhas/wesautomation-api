# Tasks: Página inicial (index)

**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Fase 1: Testes (test-first)
- [x] T001 [US1] Escrever teste: `GET /` retorna 200, `text/html` e contém "em desenvolvimento" em `tests/index.test.ts`
- [x] T002 [US1] Escrever teste: HTML tem `lang="pt-BR"`, meta viewport e nenhum `src=`/`href=` externo
- [x] T003 Escrever teste: `POST /` retorna 405 com `Allow: GET`
- [x] T004 Confirmar que os testes falham antes da implementação

## Fase 2: Implementação
- [x] T005 Criar `src/routes/index.ts` com `INDEX_HTML` (FR-001 a FR-003) e 405 para outros métodos (FR-004)
- [x] T006 Montar o router em `src/app.ts`
- [x] T007 Executar `npm test` e confirmar que todos passam

## Fase 3: Polimento
- [x] T008 Executar `npm run build`
- [x] T009 Smoke local com `node dist/server.js` (GET / → 200)
- [x] T010 Atualizar a tabela de rotas no `README.md`

## Dependências
- T001–T003 antes de T005–T006 (test-first).
- T007 depende de T005–T006.
