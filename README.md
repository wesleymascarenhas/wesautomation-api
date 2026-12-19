# wesautomation-api

API geral de apoio da wesautomation, em Node.js + TypeScript com Express.

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/notification` | Verificação de disponibilidade. Retorna `200` com `{ "status": "ok" }`. |
| POST | `/notification` | Aceita `{ "message": "texto" }` (1 a 500 caracteres). Retorna `202` com `id` e `receivedAt`. Não persiste mensagens nesta versão. |

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento, com recarga automática
npm test           # testes (Vitest + Supertest)
npm run build      # compila para dist/
npm start          # roda dist/server.js (usa a variável PORT, padrão 3000)
```

## Desenvolvimento

O projeto segue Spec Kit (SDD). Especificações estão em `specs/` e a constitution em `.specify/memory/constitution.md`.

## Fluxo de branches

| Branch | Função |
|---|---|
| `main` | Produção. Recebe apenas PRs vindas da `develop`. |
| `develop` | Integração e homologação. Recebe PRs de `feature/*`, `fix/*` e `doc/*`. |
| `feature/<nome>` | Nova funcionalidade, criada a partir da `main`. |
| `fix/<nome>` | Correção de bug. |
| `doc/<nome>` | Documentação. |

1. Crie a branch com prefixo a partir da `main`.
2. Abra uma PR para `develop`. O CI roda build e testes, e a política de branches valida o nome.
3. Após validação em `develop`, abra uma PR de `develop` para `main`. O merge dispara o deploy em produção.
