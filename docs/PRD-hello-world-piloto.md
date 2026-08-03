# PRD — Hello World — Piloto Metodologia

| Campo | Valor |
|-------|--------|
| **Versão do documento** | 1.0 (aprovado) |
| **Data** | 2026-08-03 |
| **Autor do rascunho** | IA (Arquiteto assistido) |
| **Status** | Aprovado pelo Gestor |
| **Projeto** | Hello World — Piloto Metodologia |

---

## 1. Resumo executivo

Construir uma **aplicação web mínima e estática** que exibe uma mensagem de boas-vindas personalizável e contextualiza o piloto da metodologia **Gestor · Analista · IA**. O produto é **fictício**, com escopo deliberadamente pequeno, para exercitar o fluxo completo PRD → backlog (3 ondas) → plano técnico → implementação → testes — sem distrações de domínio complexo.

**Entrega alvo:** página única (`index.html` + assets), aberta localmente ou servida estaticamente, funcional em navegadores modernos, sem backend.

---

## 2. Contexto e problema

### 2.1 Contexto

A Confitec está validando uma metodologia embarcada de desenvolvimento com IA, com papéis humanos de **Gestor** (negócio) e **Analista** (técnica), e backlog versionado em Git (`git-only`). Este repositório é o **piloto fictício** dessa metodologia.

### 2.2 Problema

Sem um produto concreto — ainda que mínimo — não há como:

- Decompor Epics, Features, Requirements e Tasks de forma realista;
- Exercitar gates de aprovação e publicação do backlog;
- Validar planos técnicos, implementação e critérios de aceite ponta a ponta.

### 2.3 Oportunidade

Um **Hello World enriquecido** (personalização + contexto do piloto) oferece escopo suficiente para 2–3 Epics e ~6–8 Features, permanecendo implementável em poucas Tasks.

---

## 3. Objetivos

| # | Objetivo | Métrica de sucesso |
|---|----------|-------------------|
| O1 | Entregar mensagem de boas-vindas funcional | Usuário vê "Hello, {nome}!" após informar o nome |
| O2 | Comunicar propósito do piloto | Página exibe resumo da metodologia e link para documentação |
| O3 | Validar metodologia ponta a ponta | Todas as ondas do backlog publicadas e pelo menos 1 Task implementada com testes |
| O4 | Manter simplicidade técnica | Zero backend; deploy = abrir arquivo ou servir pasta estática |

---

## 4. Personas

| Persona | Papel | Necessidade |
|---------|-------|-------------|
| **Gestor piloto** | Aprova PRD e backlog | Visualizar escopo claro, critérios de aceite verificáveis |
| **Analista piloto** | Valida Tasks e planos | Requisitos técnicos explícitos, testáveis, sem ambiguidade |
| **Visitante demo** | Abre a aplicação | Ver boas-vindas personalizada e entender o que é o piloto |
| **Arquiteto / IA** | Conduz PRD e execução | Escopo estável o suficiente para não re-trabalhar gates |

---

## 5. Escopo

### 5.1 Dentro do escopo (MVP)

1. **Página única** com layout responsivo básico (mobile + desktop).
2. **Campo de nome** + botão ou ação que atualiza a saudação em tempo real.
3. **Mensagem padrão** quando nenhum nome foi informado (ex.: "Hello, World!").
4. **Bloco informativo** sobre o piloto (metodologia, papéis, link para `README.md` ou texto equivalente embutido).
5. **Identidade visual mínima** alinhada ao projeto (cor de marca `#ff5a00`, marca "P").
6. **Persistência local opcional** do último nome via `localStorage` (melhora demo, complexidade baixa).
7. **Instruções de execução** no README do produto (como abrir localmente).

### 5.2 Fora do escopo (explicitamente)

- Backend, API, autenticação, banco de dados.
- Internacionalização (i18n) — idioma fixo: **português (BR)**.
- Integração com PBM-Tracker ou backlog em runtime (Tracker permanece artefato separado do Gestor).
- CI/CD completo, deploy em produção, monitoramento.
- Framework SPA pesado — preferir HTML/CSS/JS vanilla ou ferramenta mínima acordada no plano técnico.
- Acessibilidade avançada (WCAG AA completo) — apenas boas práticas básicas (labels, contraste razoável).

### 5.3 Futuro (pós-MVP, não bloqueia aprovação)

- Tema claro/escuro.
- Animação na saudação.
- PWA offline completo.

---

## 6. Requisitos funcionais (alto nível)

Estes requisitos orientam a **onda 2**; IDs provisórios para rastreio.

| ID | Requisito | Prioridade |
|----|-----------|------------|
| RF-01 | O sistema deve exibir a mensagem "Hello, World!" ao carregar, se não houver nome salvo | Must |
| RF-02 | O usuário deve poder informar um nome em campo de texto | Must |
| RF-03 | Ao confirmar o nome, a saudação deve atualizar para "Hello, {nome}!" sem recarregar a página | Must |
| RF-04 | O nome informado deve ser persistido em `localStorage` e restaurado na próxima visita | Should |
| RF-05 | A página deve exibir seção "Sobre o piloto" com texto fixo sobre Gestor · Analista · IA | Must |
| RF-06 | A seção informativa deve indicar que o projeto é fictício e parte de validação de metodologia | Must |
| RF-07 | Deve ser possível limpar o nome salvo e voltar ao estado padrão | Could |
| RF-08 | Entrada de nome deve ignorar espaços extras no início/fim | Should |

---

## 7. Requisitos não-funcionais

| ID | Requisito | Critério |
|----|-----------|----------|
| RNF-01 | Compatibilidade | Chrome, Edge e Firefox (últimas 2 versões); mobile Safari iOS 15+ |
| RNF-02 | Performance | First paint < 1s em ambiente local |
| RNF-03 | Simplicidade | Sem dependências de runtime externas obrigatórias (CDN opcional, documentar se usado) |
| RNF-04 | Manutenibilidade | Código legível; estrutura de pastas clara (`src/` ou raiz documentada) |
| RNF-05 | Testabilidade | Lógica de saudação e normalização de nome coberta por testes unitários |
| RNF-06 | Segurança | Sanitizar exibição do nome (evitar XSS via `innerHTML` com input do usuário) |

---

## 8. Experiência do usuário (visão)

```
┌─────────────────────────────────────────────┐
│  [P]  Hello World — Piloto Metodologia      │
├─────────────────────────────────────────────┤
│                                             │
│         Hello, World!                       │
│         (ou Hello, {nome}!)                 │
│                                             │
│   ┌─────────────────────┐  [ Salvar ]       │
│   │ Seu nome            │                   │
│   └─────────────────────┘                   │
│                                             │
│   ─── Sobre o piloto ───                    │
│   Projeto fictício para validar metodologia │
│   Gestor · Analista · IA · backlog git-only │
│                                             │
└─────────────────────────────────────────────┘
```

**Fluxo principal:** abrir página → (opcional) nome restaurado do storage → editar nome → salvar → saudação atualizada → recarregar → nome persistido.

---

## 9. Stack técnica (proposta para plano técnico)

> Premissa do PRD; o Analista pode ajustar no Plano Técnico da primeira Task.

| Camada | Proposta |
|--------|----------|
| UI | HTML5 + CSS3 + JavaScript (ES modules) |
| Testes | Vitest ou Jest (somente funções puras de saudação/normalização) |
| Build | Opcional: nenhum (abrir `index.html`) ou Vite estático se Analista preferir |
| Hospedagem demo | Arquivo local / `npx serve` |

---

## 10. Epics sugeridos (onda 1 — rascunho)

> Sujeito a revisão do Gestor na decomposição da onda 1.

| Epic | Título | Objetivo |
|------|--------|----------|
| **E1** | Experiência de boas-vindas | Saudação, entrada de nome, persistência |
| **E2** | Conteúdo e identidade do piloto | Copy, marca, layout responsivo |
| **E3** | Qualidade e entrega | Testes, README de execução, critérios de aceite verificáveis |

Features provisórias (para discussão na onda 1):

- **E1-F1** — Componente de saudação dinâmica
- **E1-F2** — Formulário de nome e validação básica
- **E1-F3** — Persistência em `localStorage`
- **E2-F1** — Layout e identidade visual (marca P, `#ff5a00`)
- **E2-F2** — Seção "Sobre o piloto"
- **E3-F1** — Testes unitários da lógica de saudação
- **E3-F2** — Documentação de execução local

---

## 11. Critérios de aceite do MVP (produto)

- [ ] Abrir a aplicação localmente exibe "Hello, World!" sem interação.
- [ ] Informar "Maria" e salvar exibe "Hello, Maria!".
- [ ] Recarregar a página mantém "Maria" (RF-04).
- [ ] Seção "Sobre o piloto" visível com texto coerente com `AGENTS.md`.
- [ ] Nome com tags HTML (`<script>`) não executa script — exibição segura.
- [ ] Testes unitários passam para funções de saudação/normalização.
- [ ] README do produto explica como rodar localmente.

---

## 12. Riscos e mitigações

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Escopo crescer além do piloto | Atrasa validação da metodologia | Gates rígidos; lista "fora do escopo" |
| Stack discutida demais no PRD | Bloqueia onda 1 | Stack como proposta; decisão final no Plano Técnico |
| Persistência `localStorage` falhar em modo privado | Demo degradada | Graceful fallback: funciona sem persistência |
| Confundir produto com PBM-Tracker | Escopo difuso | Manter apps separados; PRD deixa explícito |

---

## 13. Premissas e dependências

- Gestor disponível para aprovar PRD e ondas 1–2.
- Analista disponível para validar onda 3 e planos técnicos.
- Repositório Git privado já provisionado (`HelloWorld-Piloto`).
- Metodologia em `AGENTS.md` é normativa para o piloto.
- Não há prazo legal externo; meta interna sugerida: MVP em **2–3 ciclos de execução** após onda 3.

---

## 14. Glossário

| Termo | Definição |
|-------|-----------|
| **Gestor** | Aprova negócio: PRD, Epics, Features, Requirements |
| **Analista** | Valida Tasks; revisa Plano Técnico; autoriza código |
| **Onda** | Fase de publicação do backlog (1: E+F, 2: Req, 3: Tasks) |
| **git-only** | Backlog versionado em `docs/backlog/` + export PBM |
| **MVP** | Mínimo para demo e validação metodológica |

---

## 15. Aprovação

| Papel | Nome | Data | Decisão |
|-------|------|------|---------|
| Gestor | *(validação PRD-Review.html)* | 2026-08-03 | ☑ Aprovado |
| Arquiteto | IA | 2026-08-03 | Rascunho entregue · gate registrado |

**Após aprovação:** commit deste arquivo → registrar gate em `docs/governance/version-gates.md` e `docs/governance/project-walkthrough-log.md` → iniciar onda 1 (Epics + Features).

---

## Histórico de revisões

| Versão | Data | Autor | Alteração |
|--------|------|-------|-----------|
| 0.1 | 2026-08-03 | IA | Rascunho inicial para revisão do Gestor |
| 1.0 | 2026-08-03 | Gestor | Aprovado — checklist completo, sem observações |
