# Plano Técnico — T-01 — Scaffold, lógica pura e testes unitários

| Campo | Valor |
|-------|--------|
| **Task** | T-01 |
| **Estado** | Implementado — Auto Review OK · `npm test` exit 0 |
| **Autor** | IA (Arquiteto) |
| **Data** | 2026-08-03 |
| **Requirements** | REQ-E1-F1-01, REQ-E1-F1-02, REQ-E1-F2-03, REQ-E1-F2-04, REQ-E3-F1-01, REQ-E3-F1-02, REQ-E3-F1-03 |
| **Gate** | Analista revisa → autoriza implementação |

---

## 1. Objetivo técnico

Entregar a base do produto: estrutura de pastas, funções puras de saudação/normalização e suite de testes unitários executável com `npm test`. Sem UI interativa (T-02).

---

## 2. Decisões de stack (fechamento do PRD § 9)

| Item | Decisão | Motivo |
|------|---------|--------|
| Runtime app | HTML + CSS + JS vanilla (ES modules) | Alinha a O4 / RNF-03; sem SPA |
| Build da página | Nenhum nesta Task | Abrir `index.html` direto; Vite só se Analista pedir depois |
| Testes | **Vitest** | Nativo ESM, leve, script `npm test` simples |
| Package manager | npm | Padrão Node |
| Node | ≥ 18 LTS | Premissa para Vitest atual |

**Alternativa rejeitada:** Jest — funciona, mas exige mais config ESM para o mesmo escopo de funções puras.

---

## 3. Estrutura de pastas proposta

```text
/
├── index.html                 # placeholder mínimo (shell da página; UI em T-02/T-04)
├── package.json               # type: module, script test
├── vitest.config.js           # environment: node
├── src/
│   └── greeting.js            # formatGreeting + normalizeName
└── tests/
    └── greeting.test.js
```

`README.md` da raiz permanece o do piloto; instruções de execução do **produto** ficam para T-05. Em T-01 o comando de teste vive em `package.json` (`"test": "vitest run"`).

---

## 4. Contratos das funções

### 4.1 `normalizeName(raw)`

| Entrada | Saída |
|---------|--------|
| `string` com conteúdo após trim | `string` trimada |
| `""`, só espaços, `null`, `undefined`, não-string | `null` |

**Contrato documentado (JSDoc):** retorno vazio = `null` (não `""`), para o caller distinguir “sem nome” de forma inequívoca.

```js
/**
 * Normaliza o nome informado pelo usuário.
 * @param {unknown} raw
 * @returns {string|null} nome trimado, ou null se vazio/ausente/inválido
 */
export function normalizeName(raw) { /* ... */ }
```

### 4.2 `formatGreeting(name)`

| Entrada | Saída |
|---------|--------|
| `null`, `undefined`, `""` | `"Hello, World!"` |
| string não vazia (já normalizada) | `"Hello, {name}!"` |

Não aplica trim internamente — quem chama usa `normalizeName` antes (T-02). Em testes unitários, cobrir também chamada direta com `null`/`undefined`.

```js
/**
 * Formata a saudação exibida na UI.
 * @param {string|null|undefined} name
 * @returns {string}
 */
export function formatGreeting(name) { /* ... */ }
```

---

## 5. Casos de teste obrigatórios

| # | Função | Caso | Expectativa | REQ |
|---|--------|------|-------------|-----|
| 1 | `formatGreeting` | `null` / `undefined` / `""` | `"Hello, World!"` | REQ-E1-F1-01, REQ-E3-F1-01 |
| 2 | `formatGreeting` | `"Maria"` | `"Hello, Maria!"` | REQ-E1-F1-02, REQ-E3-F1-01 |
| 3 | `normalizeName` | `"  Ana  "` | `"Ana"` | REQ-E1-F2-03, REQ-E3-F1-02 |
| 4 | `normalizeName` | `"   "` | `null` | REQ-E1-F2-03, REQ-E3-F1-02 |
| 5 | `normalizeName` | `""` / `null` | `null` | REQ-E1-F2-04 |
| 6 | composição | `formatGreeting(normalizeName("  Ana  "))` | `"Hello, Ana!"` | integração lógica |

XSS / `textContent` ficam para T-02 (REQ-E1-F1-03).

---

## 6. Passos de implementação

1. Criar `package.json` (`"type": "module"`, devDependency `vitest`, script `"test": "vitest run"`).
2. Criar `vitest.config.js` (`test.environment: "node"`).
3. Implementar `src/greeting.js` com JSDoc dos contratos.
4. Escrever `tests/greeting.test.js` (casos da § 5).
5. Criar `index.html` placeholder (título do projeto + nota “UI em T-02”; sem formulário).
6. Rodar `npm install` e `npm test` — exit code 0.
7. Auto Review: contratos, cobertura dos REQs da Task, sem UI/storage.

---

## 7. Critérios de verificação (Analista / DoD)

- [ ] `npm test` retorna exit code 0
- [ ] Funções exportadas como ESM de `src/greeting.js`
- [ ] Casos § 5 passam
- [ ] Contrato `normalizeName` → `null` documentado em JSDoc
- [ ] Sem formulário, storage ou estilos de marca nesta Task

**Nota REQ-E3-F1-03:** documentação no README do produto fica em **T-05**; em T-01 o critério operacional é `npm test` com exit 0 + script no `package.json`.

---

## 8. Riscos e mitigações

| Risco | Mitigação |
|-------|-----------|
| Confusão `null` vs `""` | JSDoc + testes explícitos |
| Escopo vazar para UI | Fora de escopo T-01; placeholder só |
| Vitest version drift | Fixar versão major no `package.json` na implementação |

---

## 9. Fora deste plano

- Wire DOM / Salvar / Limpar (T-02)
- `localStorage` (T-03)
- Layout P / `#ff5a00` / Sobre o piloto (T-04)
- README de execução (T-05)

---

## 10. Aprovação

| Papel | Decisão | Data | Observações |
|-------|---------|------|-------------|
| Analista | ☑ Revisado / autorizado | 2026-08-03 | Sem ajustes |
| Arquiteto | Rascunho entregue | 2026-08-03 | |

**Após autorização:** implementar T-01 → Auto Review → evidenciar `npm test` → registrar gate em `version-gates.md` e `project-walkthrough-log.md`.
