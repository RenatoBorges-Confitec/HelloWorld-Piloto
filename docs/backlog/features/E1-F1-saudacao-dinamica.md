# E1-F1 — Componente de saudação dinâmica

| Campo | Valor |
|-------|--------|
| **ID** | E1-F1 |
| **Epic** | E1 — Experiência de boas-vindas |
| **Estado** | Publicado (onda 1) |
| **PRD** | RF-01, RF-03, RNF-06 |

## Descrição

Componente visual que exibe a mensagem de saudação. Estado padrão: "Hello, World!". Quando um nome válido é fornecido, exibe "Hello, {nome}!" sem recarregar a página. Exibição segura (sem XSS).

## Escopo

- Elemento de título/heading para a saudação
- Função pura `formatGreeting(name)` → string
- Renderização via `textContent` (não `innerHTML` com input do usuário)

## Fora do escopo

- Formulário de entrada (E1-F2)
- Persistência (E1-F3)

## Critérios de aceite (Feature)

- [ ] Sem nome: exibe "Hello, World!"
- [ ] Com nome "Maria": exibe "Hello, Maria!"
- [ ] Input `<script>alert(1)</script>` não executa script
