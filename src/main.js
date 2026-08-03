import { formatGreeting, normalizeName } from "./greeting.js";

/** @type {(name: string|null) => void} */
let namePersistenceHandler = () => {};

/**
 * Hook para T-03 (persistência). Recebe nome normalizado ou null ao limpar.
 * @param {(name: string|null) => void} fn
 */
export function setNamePersistenceHandler(fn) {
  namePersistenceHandler = typeof fn === "function" ? fn : () => {};
}

function notifyNameChange(name) {
  namePersistenceHandler(name);
}

function boot() {
  const greetingEl = document.getElementById("greeting");
  const formEl = document.getElementById("name-form");
  const nameInput = document.getElementById("name-input");
  const clearBtn = document.getElementById("clear-btn");

  if (!greetingEl || !formEl || !nameInput || !clearBtn) {
    return;
  }

  function renderGreeting(name) {
    greetingEl.textContent = formatGreeting(name);
  }

  function applyName(raw) {
    const name = normalizeName(raw);
    renderGreeting(name);
    nameInput.value = name ?? "";
    notifyNameChange(name);
    return name;
  }

  function clearName() {
    nameInput.value = "";
    renderGreeting(null);
    notifyNameChange(null);
  }

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    applyName(nameInput.value);
  });

  clearBtn.addEventListener("click", () => {
    clearName();
  });

  renderGreeting(null);
}

boot();
