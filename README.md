# wesautomation-api

API geral de apoio da wesautomation, em Node.js + TypeScript com Express.

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Página inicial amigável informando que a aplicação está em desenvolvimento (HTML). |
| GET | `/notification` | Verificação de disponibilidade. Retorna `200` com `{ "status": "ok" }`. |
| POST | `/notification` | Aceita `{ "message": "texto" }` (1 a 500 caracteres). Retorna `202` com `id` e `receivedAt`. Não persiste mensagens nesta versão. |
| POST | `/redirect` | Retorna `200` com `{ "status": "ok" }`, independentemente do corpo (que é ignorado). Responde em menos de 500 ms. |

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento, com recarga automática
npm test           # testes (Vitest + Supertest)
npm run build      # compila para dist/
npm start          # roda dist/server.js (usa a variável PORT, padrão 3000)
```

## Variáveis de ambiente

Modelo em `.env.example`. Valores reais nunca vão para o git.

- **Local:** copie `.env.example` para `.env` e rode `node --env-file-if-exists=.env dist/server.js`.
- **Fly.io:** `flyctl secrets set NOME=valor -a wesautomation-api`.

## Deploy

- Deploy em produção acontece **somente** no merge para `main` (workflow `fly-deploy.yml`).
- O job usa o environment `production`, que exige **aprovação manual** antes de cada deploy.
- O secret `FLY_API_TOKEN` é um token limitado ao app `wesautomation-api` (validade de 1 ano), criado com `flyctl tokens create deploy`. Para trocá-lo, gere um novo e atualize o secret no GitHub.

## Desenvolvimento

O projeto segue Spec Kit (SDD). Especificações estão em `specs/` e a constitution em `.specify/memory/constitution.md`.

## Fluxo de branches

| Branch | Função |
|---|---|
| `main` | Produção. Recebe apenas PRs vindas da `develop`. Protegida. |
| `develop` | Integração e homologação. Recebe PRs de `feature/*`, `fix/*`, `hotfix/*` e `docs/*`. Protegida. |
| `feature/<nome>` | Nova funcionalidade. Sai sempre da `develop`. |
| `fix/<nome>` | Correção de bug. Sai sempre da `develop`. |
| `hotfix/<nome>` | Correção urgente. Sai sempre da `develop`, passa pela `develop` e depois vai para `main`. |
| `docs/<nome>` | Documentação. Sai sempre da `develop`. |

Regras:
1. Crie a branch a partir da `develop` atualizada, com prefixo válido.
2. Abra PR para `develop`. O CI roda build e testes, e a política de branches valida o nome e se a branch está atualizada com a `develop`.
3. Após revisão e testes em `develop`, abra PR de `develop` para `main`. O merge dispara o deploy em produção.
4. A `develop` precisa conter a `main` atual. Se uma correção foi aplicada direto na `main`, reintegre-a na `develop` antes da PR para `main`.
