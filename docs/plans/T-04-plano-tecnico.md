# Plano Técnico — T-04 — Layout, marca e seção Sobre o piloto

| Campo | Valor |
|-------|--------|
| **Task** | T-04 |
| **Estado** | Implementado — Auto Review OK · autorizado Analista |
| **Autor** | IA (Arquiteto) |
| **Data** | 2026-08-03 |
| **Requirements** | REQ-E2-F1-01, REQ-E2-F1-02, REQ-E2-F1-03, REQ-E2-F2-01, REQ-E2-F2-02, REQ-E2-F2-03 |
| **Dependências** | T-02 (área interativa); T-03 já no repo |
| **Gate** | Analista revisa → autoriza implementação |

---

## 1. Objetivo técnico

Aplicar identidade visual do piloto (marca P, `#ff5a00`, layout responsivo) e a seção fixa “Sobre o piloto” abaixo da área interativa. Sem tema escuro, sem PBM-Tracker, sem README (T-05).

---

## 2. Decisões

| Item | Decisão | Motivo |
|------|---------|--------|
| CSS | Arquivo `src/styles.css` linkado no `index.html` | Separar estilo do markup; página continua estática leve |
| Cor de marca | `--brand: #ff5a00` (CSS variable) | Alinha a `project-config.json` / PRD |
| Header | Barra superior com marca “P” + título do produto | REQ-E2-F1-01 |
| Tipografia | `system-ui` stack | Sem CDN/fonts externas (RNF-03 / first paint) |
| Breakpoint | Conteúdo `max-width` + padding; form em wrap | 375px e 1280px sem overflow horizontal |
| Sobre | `<section>` após `<main>` interativo (ou dentro de main após o form) | REQ-E2-F2-01 — abaixo da área interativa |
| JS | Sem mudança de comportamento | Só markup/CSS |

**Proposta de estrutura do body:**

```html
<header class="site-header">…marca P + título…</header>
<main class="app">
  <h1 id="greeting">…</h1>
  <form id="name-form">…</form>
  <section id="about" class="about" aria-labelledby="about-title">…</section>
</main>
```

IDs `#greeting`, `#name-form`, `#name-input`, `#clear-btn` **permanecem** (T-02/T-03).

---

## 3. Header (REQ-E2-F1-01)

- Elemento visual da marca “P” (ex.: `.brand-mark`) com fundo `#ff5a00` e texto branco
- Título textual: `Hello World — Piloto Metodologia`
- Accent da marca também em botão Salvar ou borda do header (além do logo)

---

## 4. Copy “Sobre o piloto” (REQ-E2-F2-*)

Título: **Sobre o piloto**

Texto proposto (3–5 frases, ajustável na revisão):

> Este é um produto **fictício** criado para validar a metodologia embarcada **Gestor · Analista · IA**, com backlog **git-only**. O Gestor aprova negócio (PRD e ondas 1–2); o Analista valida Tasks e planos técnicos; a IA redige e implementa após os gates. Não há backend — apenas uma página estática de demonstração do fluxo metodológico.

Deve conter literalmente: `Gestor`, `Analista`, `IA`, e indicação de fictício/piloto/validação + `git-only`.

---

## 5. CSS responsivo e performance (REQ-E2-F1-02/03)

- `box-sizing: border-box` global; `overflow-x` evitado via `max-width: 100%` e padding horizontal
- `main` / container ~ `min(40rem, 100%)` centrado
- Sem imagens pesadas, sem fontes remotas, sem libs CSS
- First paint: abrir via servidor estático — conteúdo imediato

Verificação: DevTools 375px e 1280px — sem scroll horizontal.

---

## 6. Arquivos

```text
index.html       # header + section about; link styles.css
src/styles.css   # NOVO — tokens, header, form, about, responsive
src/main.js      # inalterado (salvo se seletor quebrar — não deve)
```

Remover `<style>` inline atual de `index.html` (migrar para `styles.css`).

---

## 7. Passos de implementação

1. Criar `src/styles.css` com tokens e layout.
2. Atualizar `index.html`: header, about, `link` CSS; preservar IDs.
3. Conferir visual 375 / 1280; `npm test` regressão 16/16.
4. Auto Review: copy com papéis + fictício; marca P e `#ff5a00`; IDs intactos.

---

## 8. Critérios de verificação (DoD)

- [x] Marca “P” e `#ff5a00` visíveis no header
- [x] Viewports 375px e 1280px sem overflow horizontal
- [x] Título “Sobre o piloto” abaixo do formulário/saudação
- [x] Texto menciona Gestor, Analista, IA e caráter fictício/piloto
- [x] `npm test` exit 0

---

## 9. Fora deste plano

- Tema claro/escuro
- Documentação README (T-05)
- Alterar lógica de saudação/storage

---

## 10. Aprovação

| Papel | Decisão | Data | Observações |
|-------|---------|------|-------------|
| Analista | ☑ Revisado / autorizado | 2026-08-03 | Seguir com implementação |
| Arquiteto | Rascunho entregue | 2026-08-03 | |

**Após autorização:** implementar T-04 → Auto Review → evidenciar DoD → registrar gate.
