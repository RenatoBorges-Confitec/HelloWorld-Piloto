/** Chave fixa de persistência do nome (REQ-E1-F3-01). */
export const STORAGE_KEY = "hello-piloto:name";

/**
 * Lê o nome persistido.
 * @returns {string|null}
 */
export function loadStoredName() {
  try {
    const value = globalThis.localStorage?.getItem(STORAGE_KEY);
    if (value == null || value === "") {
      return null;
    }
    return value;
  } catch {
    return null;
  }
}

/**
 * Persiste ou remove o nome. Nunca lança para o caller.
 * @param {string|null} name
 */
export function saveStoredName(name) {
  try {
    const storage = globalThis.localStorage;
    if (!storage) {
      return;
    }
    if (name == null || name === "") {
      storage.removeItem(STORAGE_KEY);
      return;
    }
    storage.setItem(STORAGE_KEY, name);
  } catch {
    // Graceful fallback — app continues without persistence (REQ-E1-F3-03)
  }
}
