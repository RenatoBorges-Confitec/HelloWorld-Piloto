# T-01 — Scaffold, lógica pura e testes unitários

| Campo | Valor |
|-------|--------|
| **ID** | T-01 |
| **Estado** | Publicado (onda 3) · DoD cumprido |
| **Features** | E1-F1 (lógica), E1-F2 (lógica), E3-F1 |
| **Requirements** | REQ-E1-F1-01, REQ-E1-F1-02, REQ-E1-F2-03, REQ-E1-F2-04, REQ-E3-F1-01, REQ-E3-F1-02, REQ-E3-F1-03 |
| **Estimativa sugerida** | S |
| **Dependências** | — |

## Objetivo

Criar a estrutura do app, as funções puras `formatGreeting` e `normalizeName`, e a suite Vitest executável via `npm test`.

## Escopo

- Estrutura de pastas (`src/`, testes, `index.html` placeholder se necessário)
- `package.json` com Vitest e script `test`
- `formatGreeting(name)` — default `Hello, World!`; nome válido → `Hello, {nome}!`
- `normalizeName(raw)` — trim; só espaços → vazio/`null` (contrato documentado)
- Testes cobrindo os casos dos REQs listados

## Fora do escopo

- UI do formulário/saudação (T-02)
- Persistência (T-03)
- Layout visual e copy (T-04)
- README de execução do produto (T-05) — comando de teste pode constar em `package.json` até T-05

## Definition of Done

- [x] `npm test` (ou equivalente) exit code 0
- [x] Funções exportáveis como ES modules
- [x] Casos: default, Maria, trim, string só espaços
- [x] Contrato de retorno vazio de `normalizeName` documentado no código (JSDoc ou comentário)
