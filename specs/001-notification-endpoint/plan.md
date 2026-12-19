# Implementation Plan: Endpoint de Notificação

**Branch**: `001-notification-endpoint` | **Spec**: [spec.md](./spec.md)

## Resumo
Criar uma API Express em TypeScript com `GET /notification` (health, 200) e `POST /notification` (validação e aceite, 202), com testes de contrato via Vitest + Supertest. Sem persistência.

## Contexto Técnico
- **Linguagem**: TypeScript 5.x, `strict: true`, módulos ESM ou CommonJS conforme o `tsconfig`.
- **Framework**: Express 5 (`express.json()` para parsing, tratamento de erro central).
- **Testes**: Vitest + Supertest, sem subir porta fixa (usa `app` exportado).
- **Build/Run**: `tsc` gera `dist/`; `node dist/server.js` em produção.
- **Alvo**: Fly.io (container Node, porta via `PORT`).

## Check de Constitution
- I (TypeScript estrito): atendido por `tsconfig` com `strict`.
- II (rotas independentes): `src/routes/notification.ts` separado; `src/app.ts` monta as rotas.
- III (test-first): testes em `tests/notification.test.ts` escritos antes de `src/`.
- IV (YAGNI): sem banco, sem auth.
- V (segredos): nenhum segredo necessário nesta etapa; `.gitignore` ignora `.env`.
- VI (deploy): fora desta etapa; será configurado em etapa própria.

## Estrutura do Projeto
```text
src/
├── app.ts                 # cria o app Express (sem listen)
├── server.ts              # ponto de entrada: app.listen(PORT)
└── routes/
    └── notification.ts    # GET e POST /notification
tests/
└── notification.test.ts   # contratos do endpoint
```

## Decisões
- **Validação**: checagem manual simples dos campos (sem biblioteca), dado o escopo mínimo.
- **ID**: `crypto.randomUUID()` (nativo do Node, sem dependência).
- **Erros**: middleware central em `app.ts` converte erro de JSON inválido em `400`, `Content-Type` incorreto em `415`, e rotas inexistentes em `404`.
