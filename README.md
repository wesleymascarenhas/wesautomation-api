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
