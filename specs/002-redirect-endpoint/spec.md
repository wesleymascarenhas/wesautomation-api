# Feature Specification: Endpoint /redirect

**Feature Branch**: `feature/redirect-endpoint`
**Created**: 2026-12-20
**Status**: Draft (aguardando aprovação do usuário)

## Contexto
A API `wesautomation-api` passa a expor, além de `/notification`, a rota `POST /redirect`, acessível publicamente em `https://www.wesautomation.com.br/redirect`. O pedido do usuário é que a rota responda sempre `200` e com baixa latência.

## User Scenarios & Testing

### User Story 1 - Receber requisição em /redirect (Prioridade: P1)
Como cliente da API, quero enviar `POST /redirect` e receber `200`, para confirmar que a rota responde.

**Acceptance Scenarios**:
1. **Given** a API está em execução, **When** envio `POST /redirect` sem corpo, **Then** a resposta tem status `200` e corpo JSON `{ "status": "ok" }`.
2. **Given** a API está em execução, **When** envio `POST /redirect` com corpo JSON válido, **Then** a resposta tem status `200`.
3. **Given** a API está em execução, **When** envio `POST /redirect` com corpo que não é JSON válido, **Then** a resposta tem status `200` (o corpo é ignorado).
4. **Given** a API está em execução, **When** envio `POST /redirect`, **Then** a resposta é entregue em menos de 500 ms.

### Edge Cases
- `GET /redirect` e demais métodos não são aceitos nesta versão e retornam `405`.

## Requirements

### Functional Requirements
- **FR-001**: `POST /redirect` DEVE responder `200` com `{ "status": "ok" }`, independentemente do corpo da requisição.
- **FR-002**: `POST /redirect` DEVE responder em menos de 500 ms (medido no próprio app, em testes automatizados).
- **FR-003**: A rota NÃO deve ser afetada pelo parser de JSON nem pelo tratamento de erro de `/notification`, para que um corpo malformado não gere `400`.
- **FR-004**: `GET /redirect` e outros métodos DEVEM responder `405` com cabeçalho `Allow: POST`.

### Key Entities
- Nenhuma. A rota não lê nem persiste dados.

## Success Criteria
- **SC-001**: Todos os cenários de aceitação passam em testes automatizados executados pelo CI.
- **SC-002**: Após deploy, `curl -i -X POST https://www.wesautomation.com.br/redirect` retorna `200` em menos de 500 ms.

## Fora de Escopo (nesta versão)
- Redirecionamento real (`3xx` com `Location`). A rota apenas responde `200`, conforme solicitado.
- Persistência, autenticação e rate limiting.
- Mudanças de DNS, Cloudflare ou Fly.io.

## Premissas
- Mesma stack do `001-notification-endpoint` (Node.js, TypeScript, Express).
- A interpretação "devolver 200" foi tomada como corpo `{ "status": "ok" }`; o usuário pode pedir outro corpo na revisão.
