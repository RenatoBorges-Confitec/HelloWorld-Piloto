# E1 — Experiência de boas-vindas

| Campo | Valor |
|-------|--------|
| **ID** | E1 |
| **Estado** | Publicado (onda 1) |
| **PRD** | § 5.1, § 6 (RF-01…RF-04, RF-07, RF-08) |
| **Objetivo** | Entregar saudação personalizável, entrada de nome e persistência local |

## Descrição

Epic central do MVP: o visitante vê uma mensagem de boas-vindas, informa o nome e vê a saudação atualizada em tempo real, com opção de persistir o nome entre sessões.

## Valor de negócio

Demonstra interatividade mínima do produto e cobre os objetivos O1 e parte de O4 do PRD.

## Features

| ID | Título | Estado |
|----|--------|--------|
| E1-F1 | Componente de saudação dinâmica | Rascunho |
| E1-F2 | Formulário de nome e validação básica | Rascunho |
| E1-F3 | Persistência em localStorage | Rascunho |

## Critérios de conclusão do Epic

- [ ] Saudação padrão "Hello, World!" exibida sem interação (RF-01)
- [ ] Nome informado reflete na saudação sem reload (RF-03)
- [ ] Nome persistido e restaurado quando aplicável (RF-04)
- [ ] Trim de espaços no nome (RF-08)
