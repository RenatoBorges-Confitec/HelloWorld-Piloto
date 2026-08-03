# E3-F1 — Testes unitários da lógica de saudação

| Campo | Valor |
|-------|--------|
| **ID** | E3-F1 |
| **Epic** | E3 — Qualidade e entrega |
| **Estado** | Publicado (onda 1) |
| **PRD** | RNF-05, § 11 |

## Descrição

Suite de testes para funções puras: `formatGreeting`, `normalizeName` e helpers de storage (mock). Framework: Vitest ou Jest (decisão no Plano Técnico).

## Escopo

- Testes: nome null/undefined/vazio → "Hello, World!"
- Testes: nome válido → "Hello, {nome}!"
- Testes: trim de espaços
- Testes: sanitização / caracteres especiais não quebram output
- Script `npm test` ou equivalente documentado

## Fora do escopo

- Testes E2E de browser (opcional pós-MVP)
- Cobertura de UI/CSS

## Critérios de aceite (Feature)

- [ ] Todos os testes passam localmente
- [ ] Cobertura das funções puras de E1-F1 e E1-F2
