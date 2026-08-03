# Product Backlog Mestre — Hello World — Piloto Metodologia

- **Projeto:** Hello World — Piloto Metodologia
- **PRD de origem:** `docs/PRD-hello-world-piloto.md` (v1.0 — aprovado 2026-08-03)
- **Perfil backlog:** `git-only`
- **Estado:** Onda 3 publicada
- **Versão:** 0.4.0
- **Data publicação:** 2026-08-03
- **Commit publicação:** *(preencher após commit)*

> **Export gerado** a partir de `docs/backlog/manifest.json`. Fonte operacional: fragmentos em `docs/backlog/`.

---

## Onda 1 — Epics + Features

**Gate:** Gestor · **Status:** Publicada · **Commit:** `a9bf3a2`

### E1 — Experiência de boas-vindas

| Feature | Título | Fragmento |
|---------|--------|-----------|
| E1-F1 | Componente de saudação dinâmica | `features/E1-F1-saudacao-dinamica.md` |
| E1-F2 | Formulário de nome e validação básica | `features/E1-F2-formulario-nome.md` |
| E1-F3 | Persistência em localStorage | `features/E1-F3-persistencia-localstorage.md` |

### E2 — Conteúdo e identidade do piloto

| Feature | Título | Fragmento |
|---------|--------|-----------|
| E2-F1 | Layout e identidade visual | `features/E2-F1-layout-identidade-visual.md` |
| E2-F2 | Seção "Sobre o piloto" | `features/E2-F2-secao-sobre-piloto.md` |

### E3 — Qualidade e entrega

| Feature | Título | Fragmento |
|---------|--------|-----------|
| E3-F1 | Testes unitários da lógica de saudação | `features/E3-F1-testes-unitarios.md` |
| E3-F2 | Documentação de execução local | `features/E3-F2-documentacao-execucao.md` |

---

## Onda 2 — Requirements

**Gate:** Gestor · **Status:** Publicada · **Data:** 2026-08-03 · **Total:** 24 REQs · **Commit:** `ca0b946`

| Feature | Fragmento | Requirements |
|---------|-----------|--------------|
| E1-F1 | `requirements/E1-F1.md` | REQ-E1-F1-01, REQ-E1-F1-02, REQ-E1-F1-03 |
| E1-F2 | `requirements/E1-F2.md` | REQ-E1-F2-01 … REQ-E1-F2-05 |
| E1-F3 | `requirements/E1-F3.md` | REQ-E1-F3-01 … REQ-E1-F3-04 |
| E2-F1 | `requirements/E2-F1.md` | REQ-E2-F1-01 … REQ-E2-F1-03 |
| E2-F2 | `requirements/E2-F2.md` | REQ-E2-F2-01 … REQ-E2-F2-03 |
| E3-F1 | `requirements/E3-F1.md` | REQ-E3-F1-01 … REQ-E3-F1-03 |
| E3-F2 | `requirements/E3-F2.md` | REQ-E3-F2-01 … REQ-E3-F2-03 |

---

## Onda 3 — Tasks

**Gate:** Analista · **Status:** Publicada · **Data:** 2026-08-03 · **Total:** 5 Tasks · **Cobertura:** 24/24 REQs

| Task | Título | Features | Fragmento | Deps |
|------|--------|----------|-----------|------|
| T-01 | Scaffold, lógica pura e testes unitários | E1-F1, E1-F2, E3-F1 | `tasks/T-01-scaffold-logica-testes.md` | — |
| T-02 | UI de saudação, formulário e limpar | E1-F1, E1-F2 | `tasks/T-02-ui-saudacao-formulario.md` | T-01 |
| T-03 | Persistência em localStorage | E1-F3 | `tasks/T-03-persistencia-localstorage.md` | T-02 |
| T-04 | Layout, marca e seção Sobre o piloto | E2-F1, E2-F2 | `tasks/T-04-layout-sobre-piloto.md` | T-02 |
| T-05 | Documentação de execução local | E3-F2 | `tasks/T-05-documentacao-execucao.md` | T-01 |

**Ordem de execução:** T-01 → T-02 → T-03 → T-04 → T-05

**Próxima fase:** Plano Técnico (Task a Task) → revisão Analista → implementação.
