# Plano de Implementação: Endpoint /redirect

**Spec**: [spec.md](./spec.md)

## Abordagem
- Novo router `src/routes/redirect.ts` com `POST /redirect` (200 fixo) e `405` para os demais métodos.
- Em `src/app.ts`, montar o router de `/redirect` **antes** de `express.json()`. Assim o corpo não é parseado e um JSON malformado não gera `400` (FR-003).
- Testes em `tests/redirect.test.ts` com Supertest, incluindo medição de tempo (< 500 ms).

## Arquivos
- `src/routes/redirect.ts` (novo)
- `src/app.ts` (montagem do router antes de `express.json()`)
- `tests/redirect.test.ts` (novo)
- `README.md` (tabela de rotas)
- `specs/002-redirect-endpoint/*` e `.specify/feature.json` (artefatos SDD)

## Validação
- `npm test` e `npm run build` localmente.
- CI do PR para `develop`.
- Após deploy em produção (merge para `main` com aprovação): `curl` em `https://www.wesautomation.com.br/redirect`, medindo tempo total.
