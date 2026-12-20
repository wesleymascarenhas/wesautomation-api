# Feature Specification: Página inicial (index)

**Feature Branch**: `feature/index-page`
**Created**: 2026-12-20
**Status**: Draft (aguardando aprovação do usuário)

## Contexto
Ao acessar `https://www.wesautomation.com.br/`, o visitante hoje não encontra nada útil. O pedido é uma página inicial amigável que informe que a aplicação está em desenvolvimento.

## User Scenarios & Testing

### User Story 1 - Ver a página inicial em desenvolvimento (Prioridade: P1)
Como visitante, quero abrir a raiz do site e ver uma página amigável dizendo que a aplicação está em desenvolvimento, para entender o que está acontecendo.

**Acceptance Scenarios**:
1. **Given** a API está em execução, **When** recebo `GET /`, **Then** a resposta tem status `200`, `Content-Type` `text/html` e o texto "em desenvolvimento".
2. **Given** a página foi carregada, **When** o visitante a lê, **Then** há título, mensagem explicativa em português e nenhum recurso externo (sem CDN, fontes ou scripts de terceiros).

### Edge Cases
- `GET /notification` e `POST /redirect` continuam funcionando como antes.
- Métodos diferentes de `GET` em `/` (ex.: `POST /`) respondem `405` com `Allow: GET`.

## Requirements

### Functional Requirements
- **FR-001**: `GET /` DEVE responder `200` com HTML em UTF-8 contendo a informação de que a aplicação está em desenvolvimento.
- **FR-002**: A página DEVE ser em português (`lang="pt-BR"`), responsiva (meta viewport) e legível em modo claro e escuro.
- **FR-003**: A página DEVE ser autocontida: CSS inline, sem JavaScript de terceiros e sem imagens externas.
- **FR-004**: `POST /` e outros métodos que não `GET`/`HEAD` DEVEM responder `405` com `Allow: GET`.

### Key Entities
- Nenhuma.

## Success Criteria
- **SC-001**: Testes automatizados de `GET /` e `POST /` passam no CI.
- **SC-002**: Após deploy, `https://www.wesautomation.com.br/` mostra a página com status `200`.

## Fora de Escopo
- Links de navegação, formulário de contato, analytics e internacionalização.
- Alterações em DNS, Cloudflare ou Fly.io.

## Premissas
- A página é servida pela própria API (HTML inline), sem build de front-end.
- Texto de exemplo da mensagem foi escrito pelo agente; o usuário pode pedir ajustes na revisão.
