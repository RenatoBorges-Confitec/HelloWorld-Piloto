/**
 * Normaliza o nome informado pelo usuário.
 * Contrato: retorno vazio = `null` (não string vazia), para distinguir “sem nome”.
 * @param {unknown} raw
 * @returns {string|null} nome trimado, ou null se vazio/ausente/inválido
 */
export function normalizeName(raw) {
  if (typeof raw !== "string") {
    return null;
  }
  const trimmed = raw.trim();
  return trimmed.length === 0 ? null : trimmed;
}

/**
 * Formata a saudação exibida na UI.
 * @param {string|null|undefined} name nome já normalizado (ou ausente)
 * @returns {string}
 */
export function formatGreeting(name) {
  if (name == null || name === "") {
    return "Hello, World!";
  }
  return `Hello, ${name}!`;
}
