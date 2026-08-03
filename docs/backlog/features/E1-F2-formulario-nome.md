# E1-F2 — Formulário de nome e validação básica

| Campo | Valor |
|-------|--------|
| **ID** | E1-F2 |
| **Epic** | E1 — Experiência de boas-vindas |
| **Estado** | Publicado (onda 1) |
| **PRD** | RF-02, RF-08, RF-07 |

## Descrição

Campo de texto para o usuário informar o nome, botão/ação para confirmar, e validação básica (trim de espaços, nome vazio volta ao padrão).

## Escopo

- Input com label acessível ("Seu nome")
- Botão "Salvar" (ou submit equivalente)
- Função `normalizeName(raw)` — trim; vazio → null
- Integração com E1-F1 para atualizar saudação
- Botão/ação opcional "Limpar" (RF-07 — Could)

## Fora do escopo

- Persistência entre sessões (E1-F3)

## Critérios de aceite (Feature)

- [ ] Usuário digita nome e confirma → saudação atualiza
- [ ] Espaços no início/fim são ignorados (RF-08)
- [ ] Nome vazio após trim restaura "Hello, World!"
- [ ] Limpar nome (se implementado) remove estado salvo
