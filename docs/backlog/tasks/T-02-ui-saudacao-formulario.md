# T-02 — UI de saudação, formulário e limpar

| Campo | Valor |
|-------|--------|
| **ID** | T-02 |
| **Estado** | Publicado (onda 3) · DoD cumprido |
| **Features** | E1-F1 (UI), E1-F2 |
| **Requirements** | REQ-E1-F1-01, REQ-E1-F1-02, REQ-E1-F1-03, REQ-E1-F2-01, REQ-E1-F2-02, REQ-E1-F2-03, REQ-E1-F2-04, REQ-E1-F2-05 |
| **Estimativa sugerida** | M |
| **Dependências** | T-01 |

## Objetivo

Montar a área interativa da página: exibir saudação, capturar nome, confirmar, limpar — sem XSS e sem reload.

## Escopo

- Elemento de saudação atualizado via `textContent` (nunca `innerHTML` com input do usuário)
- `<input>` + label "Seu nome" + botão "Salvar"
- Botão "Limpar" (RF-07 Could — **incluído no MVP desta Task**)
- Wire com `normalizeName` / `formatGreeting` de T-01
- Nome vazio após trim restaura `Hello, World!`
- Eventos sem recarregar a página

## Fora do escopo

- `localStorage` (T-03) — Limpar pode emitir callback/evento; remoção no storage fica em T-03
- Identidade visual completa / seção Sobre (T-04)

## Definition of Done

- [x] Load sem nome → `Hello, World!`
- [x] Salvar "Ana" → `Hello, Ana!` sem reload
- [x] `"  Maria  "` → `Hello, Maria!`
- [x] Salvar vazio → `Hello, World!`
- [x] Limpar → campo vazio + saudação padrão
- [x] Nome com tags HTML exibido como texto literal
