# T-05 — Documentação de execução local

| Campo | Valor |
|-------|--------|
| **ID** | T-05 |
| **Estado** | Publicado (onda 3) |
| **Features** | E3-F2 |
| **Requirements** | REQ-E3-F2-01, REQ-E3-F2-02, REQ-E3-F2-03 |
| **Estimativa sugerida** | S |
| **Dependências** | T-01 (tooling), preferencialmente após T-04 (app completo) |

## Objetivo

Documentar no README como abrir a app, rodar testes e onde está a lógica vs. a UI.

## Escopo

- Passos numerados para abrir localmente (`index.html` e/ou `npx serve`)
- Seção Testes: pré-requisitos (Node) + comando (`npm test`)
- Árvore de pastas do app (lógica vs UI)

## Fora do escopo

- CI/CD e deploy em produção
- Documentação da metodologia (já em `AGENTS.md`)

## Definition of Done

- [ ] README com passos para ver a página funcionando
- [ ] Comando de teste e pré-requisitos listados
- [ ] Estrutura de diretórios documentada
