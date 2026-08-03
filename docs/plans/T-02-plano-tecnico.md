# Plano Técnico — T-02 — UI de saudação, formulário e limpar

| Campo | Valor |
|-------|--------|
| **Task** | T-02 |
| **Estado** | Implementado — Auto Review OK · autorizado Analista |
| **Autor** | IA (Arquiteto) |
| **Data** | 2026-08-03 |
| **Requirements** | REQ-E1-F1-01, REQ-E1-F1-02, REQ-E1-F1-03, REQ-E1-F2-01, REQ-E1-F2-02, REQ-E1-F2-03, REQ-E1-F2-04, REQ-E1-F2-05 |
| **Dependências** | T-01 (concluída) |
| **Gate** | Analista revisa → autoriza implementação |

---

## 1. Objetivo técnico

Montar a área interativa da página única: exibir saudação, capturar nome, salvar e limpar — sem reload e sem XSS. Reutilizar `formatGreeting` / `normalizeName` de T-01. Sem `localStorage` (T-03) e sem identidade visual completa (T-04).

---

## 2. Decisões (herdadas + desta Task)

| Item | Decisão | Motivo |
|------|---------|--------|
| Módulos no browser | ES modules (`type="module"`) | Já adotado em T-01; sem bundler |
| Atualização da saudação | `textContent` apenas | REQ-E1-F1-03 anti-XSS |
| Submit | `<form>` + `preventDefault` | Acessível; Enter no campo funciona |
| Limpar (Could) | Botão `type="button"` no MVP | Task T-02 inclui RF-07 |
| Storage | Hook opcional `onNameChange(name\|null)` | T-03 pluga sem reescrever UI |
| CSS | Mínimo estrutural (espaçamento) | Marca P/`#ff5a00` na T-04 |

**Servir localmente:** abrir `index.html` via `file://` pode bloquear ES modules em alguns browsers. Premissa: `npx serve` (ou equivalente) se `file://` falhar — documentado em T-05; em T-02 validar com servidor estático se necessário.

---

## 3. Estrutura de arquivos

```text
index.html              # markup: saudação, form, Limpar
src/
  greeting.js           # (T-01 — sem mudança de contrato)
  main.js               # NOVO — wire DOM + handlers
```

Sem novos testes unitários obrigatórios (lógica já coberta em T-01). Verificação: checklist manual DoD + inspeção de não uso de `innerHTML` com input.

---

## 4. Markup (`index.html`)

Estrutura alvo (IDs estáveis para T-03/T-04):

```html
<main>
  <h1 id="greeting">Hello, World!</h1>
  <form id="name-form" novalidate>
    <label for="name-input">Seu nome</label>
    <input id="name-input" type="text" name="name" autocomplete="name">
    <button type="submit">Salvar</button>
    <button type="button" id="clear-btn">Limpar</button>
  </form>
</main>
<script type="module" src="./src/main.js"></script>
```

- Label associada via `for`/`id` (REQ-E1-F2-01)
- Sem `innerHTML` alimentado pelo usuário em qualquer ponto

---

## 5. Comportamento (`src/main.js`)

### 5.1 API interna

```js
import { formatGreeting, normalizeName } from "./greeting.js";

function renderGreeting(name) {
  greetingEl.textContent = formatGreeting(name); // nunca innerHTML
}

function applyName(raw) {
  const name = normalizeName(raw);
  renderGreeting(name);
  nameInput.value = name ?? "";
  // Extensão T-03: onNamePersisted?.(name);
  return name;
}
```

### 5.2 Eventos

| Evento | Ação |
|--------|------|
| `DOMContentLoaded` / boot | `renderGreeting(null)` → `Hello, World!` |
| `submit` do form | `preventDefault`; `applyName(input.value)` |
| click `#clear-btn` | limpar input; `renderGreeting(null)` |

Trim e vazio: cobertos por `normalizeName` → `null` → default (REQ-E1-F2-03/04).

### 5.3 Anti-XSS (REQ-E1-F1-03)

- Única escrita do nome na saudação: `textContent`
- Teste manual: salvar `<script>alert(1)</script>` → texto literal; script não executa

### 5.4 Ponto de extensão T-03

Exportar ou documentar callback/`CustomEvent` opcional após salvar/limpar, **sem** implementar storage nesta Task. Sugestão mínima:

```js
export function setNamePersistenceHandler(fn) { /* fn(name|null) */ }
```

Ou comentário `// T-03: persist here` + função stub vazia — Analista escolhe na revisão. **Proposta default:** função `notifyNameChange(name)` no-op em `main.js`, pronta para T-03 sobrescrever/importar.

---

## 6. Passos de implementação

1. Atualizar `index.html` com markup § 4 (remover placeholder de texto).
2. Criar `src/main.js` com boot, submit, limpar e `textContent`.
3. Validar no browser (Chrome/Edge): DoD da Task.
4. Confirmar `npm test` ainda 11/11 (sem regressão T-01).
5. Auto Review: sem `innerHTML` com input; sem `localStorage`; IDs estáveis.

---

## 7. Critérios de verificação (DoD)

- [x] Load → `Hello, World!`
- [x] Salvar `Ana` → `Hello, Ana!` sem reload
- [x] Salvar `  Maria  ` → `Hello, Maria!`
- [x] Salvar vazio / só espaços → `Hello, World!`
- [x] Limpar → campo vazio + `Hello, World!`
- [x] Nome com tags HTML → texto literal, sem script
- [x] `npm test` exit 0

---

## 8. Fora deste plano

- `localStorage` / chave `hello-piloto:name` (T-03)
- Header marca P, `#ff5a00`, seção Sobre (T-04)
- README de execução (T-05)

---

## 9. Aprovação

| Papel | Decisão | Data | Observações |
|-------|---------|------|-------------|
| Analista | ☑ Revisado / autorizado | 2026-08-03 | Sem ajustes |
| Arquiteto | Rascunho entregue | 2026-08-03 | |

**Após autorização:** implementar T-02 → Auto Review → evidenciar DoD → registrar gate.
