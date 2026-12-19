# Feature Specification: Endpoint de Notificação

**Feature Branch**: `001-notification-endpoint`
**Created**: 2026-12-19
**Status**: Draft (aguardando aprovação do usuário)

## Contexto
A API `wesautomation-api` é a base geral de apoio da wesautomation. Esta primeira entrega cria o recurso `/notification`, que servirá de ponto de entrada para notificações e também serve como verificação de saúde pública em `www.wesautomation.com.br/notification`.

## User Scenarios & Testing

### User Story 1 - Verificar disponibilidade (Prioridade: P1)
Como operador, quero consultar `GET /notification` e receber 200, para confirmar que a API está no ar.

**Acceptance Scenarios**:
1. **Given** a API está em execução, **When** recebo `GET /notification`, **Then** a resposta tem status `200` e corpo JSON `{ "status": "ok" }`.

### User Story 2 - Enviar notificação (Prioridade: P1)
Como cliente da API, quero enviar `POST /notification` com uma mensagem, para que ela seja aceita pelo sistema.

**Acceptance Scenarios**:
1. **Given** um corpo JSON válido `{ "message": "texto" }`, **When** envio `POST /notification`, **Then** a resposta tem status `202` e corpo JSON com `id` (string não vazia) e `receivedAt` (data ISO 8601).
2. **Given** um corpo sem `message`, ou com `message` vazio, ou com `message` maior que 500 caracteres, **When** envio `POST /notification`, **Then** a resposta tem status `400` e corpo JSON `{ "error": "<mensagem descritiva>" }`.
3. **Given** um corpo que não é JSON válido, **When** envio `POST /notification`, **Then** a resposta tem status `400`.
4. **Given** um `Content-Type` que não é JSON, **When** envio `POST /notification`, **Then** a resposta tem status `415`.

### Edge Cases
- Rota não existente (ex.: `GET /inexistente`) retorna `404`.
- `GET` e `POST` são os únicos métodos aceitos em `/notification`; os demais retornam `405`.

## Requirements

### Functional Requirements
- **FR-001**: `GET /notification` DEVE responder `200` com `{ "status": "ok" }`.
- **FR-002**: `POST /notification` DEVE aceitar JSON com campo `message` (string, 1 a 500 caracteres, após remover espaços nas pontas).
- **FR-003**: `POST /notification` DEVE responder `202` com `id` e `receivedAt` quando a entrada é válida.
- **FR-004**: `POST /notification` DEVE responder `400` com `error` quando a entrada é inválida.
- **FR-005**: A API NÃO persiste notificações nesta versão (decisão de escopo: YAGNI). O `id` é gerado apenas para identificar a requisição.
- **FR-006**: A aplicação DEVE expor `app` (Express) separado do `listen`, para testes.

### Key Entities
- **Notification (entrada)**: `{ message: string }`.
- **Notification Accepted (saída)**: `{ id: string, receivedAt: string }`.

## Success Criteria
- **SC-001**: Todos os cenários de aceitação passam em testes automatizados executados pelo CI.
- **SC-002**: Após deploy no Fly.io, `curl -i https://www.wesautomation.com.br/notification` retorna `200`.

## Fora de Escopo (nesta versão)
- Persistência de notificações, entrega a destinatários, autenticação, rate limiting e outras rotas.
- Configuração de DNS, Cloudflare e Fly.io (tratados em etapas próprias, após esta spec).

## Premissas
- Node.js LTS e TypeScript com `strict`.
- Express como framework HTTP.
- Limite de 500 caracteres escolhido como valor inicial; pode ser revisto na clarificação.
