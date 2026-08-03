# E2-F1 — Layout e identidade visual

| Campo | Valor |
|-------|--------|
| **ID** | E2-F1 |
| **Epic** | E2 — Conteúdo e identidade do piloto |
| **Estado** | Publicado (onda 1) |
| **PRD** | § 5.1 (itens 1, 5), RNF-01, RNF-02 |

## Descrição

Estrutura visual da página única: header com marca P, tipografia legível, cor de marca `#ff5a00`, layout responsivo para mobile e desktop.

## Escopo

- Header com logo/marca "P"
- Área central para saudação + formulário
- CSS responsivo (flex/grid, breakpoints básicos)
- Contraste e labels básicos (RNF parcial)

## Fora do escopo

- Copy da seção piloto (E2-F2)
- Tema escuro (pós-MVP)

## Critérios de aceite (Feature)

- [ ] Página legível em viewport 375px e 1280px
- [ ] Marca P e `#ff5a00` visíveis no header
- [ ] First paint aceitável em ambiente local (< 1s alvo)
