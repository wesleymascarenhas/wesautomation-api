# wesautomation-api Constitution

## Core Principles

### I. TypeScript Estrito
Todo código de aplicação é escrito em TypeScript com `strict` habilitado. Tipos de entrada (requisições) são validados em tempo de execução, não apenas em compilação.

### II. Rotas Pequenas e Independentes
A API é uma base geral de apoio que receberá novas rotas com o tempo. Cada rota vive em seu próprio módulo, e a aplicação Express é montada em `src/app.ts`, separada do `listen`, para permitir testes sem subir servidor.

### III. Test-First para Comportamento Público
Cada endpoint tem testes de contrato (status, corpo e erros) escritos antes da implementação. Testes são executados no CI em todo push e pull request.

### IV. Simplicidade (YAGNI)
Sem persistência, filas ou autenticação até que uma especificação aprovada as exija. Dependências só entram quando resolvem um problema concreto.

### V. Segredos Fora do Repositório
Nenhum segredo, token ou credencial é versionado. Segredos de produção ficam no Fly.io (`fly secrets`) e no GitHub Actions (Secrets). `.env` é ignorado pelo Git.

### VI. Deploy Reprodutível
O deploy para o Fly.io acontece somente a partir do GitHub Actions, após a suíte de testes passar. Não há deploy manual em produção.

## Restrições Técnicas
- Runtime: Node.js LTS, com gerenciador `npm`.
- Framework HTTP: Express.
- Testes: Vitest com Supertest.
- Hospedagem: Fly.io. DNS e proteção: Cloudflare. Repositório e CI/CD: GitHub e GitHub Actions.

## Fluxo de Desenvolvimento
- Toda mudança segue o fluxo Spec Kit (`specify` → `plan` → `tasks` → `implement`) e registra os artefatos em `specs/`.
- Mudanças em comportamento público exigem atualização da especificação antes do código.
- Pull requests passam pelo CI antes do merge.

**Version**: 1.0.0 | **Ratified**: 2026-12-19 | **Last Amended**: 2026-12-19
