# E1-F3 — Persistência em localStorage

| Campo | Valor |
|-------|--------|
| **ID** | E1-F3 |
| **Epic** | E1 — Experiência de boas-vindas |
| **Estado** | Publicado (onda 1) |
| **PRD** | RF-04, RNF-03 |

## Descrição

Salvar o último nome válido em `localStorage` e restaurá-lo ao carregar a página. Fallback gracioso se storage indisponível (modo privado, quota, etc.).

## Escopo

- Chave de storage documentada (ex.: `hello-piloto:name`)
- Salvar após confirmação do nome (E1-F2)
- Restaurar no load e aplicar à saudação
- Try/catch ou verificação de disponibilidade — app funciona sem persistência

## Fora do escopo

- Sincronização entre abas
- Criptografia ou backend

## Critérios de aceite (Feature)

- [ ] Recarregar página mantém último nome salvo
- [ ] Modo privado / storage bloqueado: app funciona sem erro visível
- [ ] Limpar nome remove entrada do storage
