# Plano Técnico — T-03 — Persistência em localStorage

| Campo | Valor |
|-------|--------|
| **Task** | T-03 |
| **Estado** | Implementado — Auto Review OK · autorizado Analista |
| **Autor** | IA (Arquiteto) |
| **Data** | 2026-08-03 |
| **Requirements** | REQ-E1-F3-01, REQ-E1-F3-02, REQ-E1-F3-03, REQ-E1-F3-04 |
| **Dependências** | T-02 (concluída) |
| **Gate** | Analista revisa → autoriza implementação |

---

## 1. Objetivo técnico

Persistir o último nome válido em `localStorage`, restaurá-lo no carregamento e degradar sem erro se o storage estiver indisponível. Integrar via hook `setNamePersistenceHandler` já previsto em T-02.

---

## 2. Decisões

| Item | Decisão | Motivo |
|------|---------|--------|
| Chave | `hello-piloto:name` (constante exportada) | REQ-E1-F3-01; documentada no código |
| Módulo | `src/storage.js` | Isolar try/catch; testável com mock |
| Integração UI | `setNamePersistenceHandler` + restore no boot | Evita acoplar `localStorage` em handlers de form |
| Valor salvo | só string normalizada não-nula | `null` no limpar → `removeItem` |
| Falha de storage | engolir exceção; retornar `null` / no-op | REQ-E1-F3-03 |
| Testes | Vitest com mock de `localStorage` | Opcional na Task; **incluído** para fallback e chave |

---

## 3. Estrutura

```text
src/
  greeting.js     # (inalterado)
  main.js         # wire handler + restore no boot
  storage.js      # NOVO
tests/
  greeting.test.js
  storage.test.js # NOVO
```

---

## 4. API `src/storage.js`

```js
/** Chave fixa de persistência do nome (REQ-E1-F3-01). */
export const STORAGE_KEY = "hello-piloto:name";

/** @returns {string|null} */
export function loadStoredName() { /* getItem + try/catch */ }

/** @param {string|null} name */
export function saveStoredName(name) {
  // name string → setItem; null → removeItem; catch → no-op
}
```

Contrato:
- `loadStoredName`: ausente/erro → `null`; valor string (trim interno opcional — preferir confiar no que foi salvo já normalizado)
- `saveStoredName("João")` → grava; `saveStoredName(null)` → remove chave
- Nunca lança para o caller

---

## 5. Integração em `src/main.js`

1. Importar `loadStoredName`, `saveStoredName` e `setNamePersistenceHandler` (já local).
2. No início de `boot`, após obter elementos:

```js
setNamePersistenceHandler((name) => {
  saveStoredName(name);
});

const restored = loadStoredName();
if (restored) {
  nameInput.value = restored;
  renderGreeting(restored);
} else {
  renderGreeting(null);
}
```

3. Remover o `renderGreeting(null)` incondicional do final do boot (substituído pelo bloco acima).
4. Salvar/Limpar já chamam `notifyNameChange` → handler persiste/remove.

**Ordem:** registrar handler **antes** de qualquer `applyName` futuro; restore não precisa passar pelo handler (evita rewrite desnecessário no load).

---

## 6. Testes (`tests/storage.test.js`)

| Caso | Expectativa |
|------|-------------|
| `saveStoredName("João")` + `loadStoredName()` | `"João"` |
| `saveStoredName(null)` após gravar | `load` → `null`; chave ausente |
| `getItem` lança | `loadStoredName()` → `null` (sem throw) |
| `setItem` lança | `saveStoredName("x")` não throw |
| `STORAGE_KEY` | `"hello-piloto:name"` |

Mock: objeto em memória com `getItem`/`setItem`/`removeItem` atribuído a `globalThis.localStorage` no `beforeEach` (Vitest node).

`npm test` deve continuar verde (greeting + storage).

---

## 7. Passos de implementação

1. Criar `src/storage.js` com constante e API § 4.
2. Criar `tests/storage.test.js`.
3. Atualizar `src/main.js` (§ 5).
4. `npm test` exit 0.
5. Verificação manual: salvar João → reload → saudação + campo; Limpar → reload → default.
6. Auto Review: try/catch em todos os acessos; sem sync entre abas.

---

## 8. Critérios de verificação (DoD)

- [x] Salvar "João" → `localStorage["hello-piloto:name"] === "João"`
- [x] Recarregar → `Hello, João!` e campo preenchido
- [x] Limpar + reload → `Hello, World!`
- [x] Storage indisponível → UI funciona; sem uncaught exception
- [x] Chave documentada (`STORAGE_KEY` + JSDoc)
- [x] `npm test` exit 0

---

## 9. Fora deste plano

- `storage` event / sync abas
- Layout e Sobre o piloto (T-04)
- README (T-05)

---

## 10. Aprovação

| Papel | Decisão | Data | Observações |
|-------|---------|------|-------------|
| Analista | ☑ Revisado / autorizado | 2026-08-03 | Sem ajustes |
| Arquiteto | Rascunho entregue | 2026-08-03 | |

**Após autorização:** implementar T-03 → Auto Review → evidenciar DoD → registrar gate.
