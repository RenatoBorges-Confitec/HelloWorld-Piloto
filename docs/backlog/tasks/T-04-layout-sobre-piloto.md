# T-04 — Layout, marca e seção Sobre o piloto

| Campo | Valor |
|-------|--------|
| **ID** | T-04 |
| **Estado** | Publicado (onda 3) · DoD cumprido |
| **Features** | E2-F1, E2-F2 |
| **Requirements** | REQ-E2-F1-01, REQ-E2-F1-02, REQ-E2-F1-03, REQ-E2-F2-01, REQ-E2-F2-02, REQ-E2-F2-03 |
| **Estimativa sugerida** | M |
| **Dependências** | T-02 (área interativa existente) |

## Objetivo

Aplicar identidade visual do piloto e a seção informativa fixa abaixo da área interativa.

## Escopo

- Header com marca "P" e accent `#ff5a00`
- CSS responsivo: legível em 375px e 1280px, sem overflow horizontal
- Página estática leve (first paint local < 1s)
- Bloco "Sobre o piloto" abaixo do formulário/saudação
- Copy: papéis Gestor · Analista · IA, backlog git-only, natureza fictícia / validação de metodologia (alinhado a `AGENTS.md`)

## Fora do escopo

- Tema escuro
- Integração com PBM-Tracker
- README de execução (T-05)

## Definition of Done

- [x] Marca P e `#ff5a00` visíveis no header
- [x] Viewports 375px e 1280px sem scroll horizontal
- [x] Título "Sobre o piloto" abaixo da área interativa
- [x] Texto menciona Gestor, Analista, IA e caráter fictício/piloto
