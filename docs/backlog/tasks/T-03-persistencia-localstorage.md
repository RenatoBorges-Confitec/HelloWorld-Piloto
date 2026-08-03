# T-03 — Persistência em localStorage

| Campo | Valor |
|-------|--------|
| **ID** | T-03 |
| **Estado** | Publicado (onda 3) |
| **Features** | E1-F3 |
| **Requirements** | REQ-E1-F3-01, REQ-E1-F3-02, REQ-E1-F3-03, REQ-E1-F3-04 |
| **Estimativa sugerida** | S |
| **Dependências** | T-02 |

## Objetivo

Persistir o último nome válido entre visitas, restaurar no load e falhar de forma graciosa se o storage estiver indisponível.

## Escopo

- Chave fixa documentada: `hello-piloto:name`
- Salvar após confirmação de nome válido (integração T-02)
- Restaurar no `DOMContentLoaded` (campo + saudação)
- Remover chave ao Limpar (T-02)
- Try/catch / availability check — app continua sem erro bloqueante

## Fora do escopo

- Sync entre abas
- Testes E2E de browser (helpers de storage podem ter unit test com mock, opcional)

## Definition of Done

- [ ] Salvar "João" → valor em `localStorage` sob `hello-piloto:name`
- [ ] Recarregar → `Hello, João!` e campo preenchido
- [ ] Limpar + reload → `Hello, World!`
- [ ] Storage indisponível → UI funciona sem uncaught exception
- [ ] Chave documentada no código
