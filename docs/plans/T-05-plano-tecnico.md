# Plano Técnico — T-05 — Documentação de execução local

| Campo | Valor |
|-------|--------|
| **Task** | T-05 |
| **Estado** | Implementado — Auto Review OK · autorizado Analista |
| **Autor** | IA (Arquiteto) |
| **Data** | 2026-08-03 |
| **Requirements** | REQ-E3-F2-01, REQ-E3-F2-02, REQ-E3-F2-03 |
| **Dependências** | T-01…T-04 (app completa) |
| **Gate** | Analista revisa → autoriza implementação |

---

## 1. Objetivo técnico

Atualizar o `README.md` da raiz com instruções para abrir a aplicação, rodar testes e entender a árvore de pastas do **produto** (lógica vs UI). Sem CI/CD; metodologia permanece em `AGENTS.md`.

---

## 2. Decisões

| Item | Decisão | Motivo |
|------|---------|--------|
| Arquivo | Ampliar `README.md` existente | Único ponto de entrada; REQ-E3-F2 |
| Conteúdo piloto | Manter tabela perfil / backlog / link GitHub | Não apagar contexto do piloto |
| Abertura local | Opção A: `npx serve` (recomendada); Opção B: `file://` com ressalva ESM | ES modules podem falhar em `file://` |
| Testes | Node ≥ 18, `npm install`, `npm test` | Já validado nas Tasks T-01…T-03 |
| Estrutura | Duas árvores: **app** e **metodologia/docs** | REQ-E3-F2-03 + clareza |

---

## 3. Seções a incluir / reorganizar no README

Ordem proposta:

1. Título + resumo (existente, leve ajuste se necessário)
2. Tabela perfil (existente)
3. **Executar a aplicação** (NOVO — REQ-E3-F2-01)
4. **Testes** (NOVO — REQ-E3-F2-02)
5. **Estrutura do produto** (NOVO — app: `index.html`, `src/`, `tests/`)
6. **Estrutura da metodologia** (adaptar bloco `docs/` atual)
7. Remover ou atualizar “Próximo passo” / handoff Workspace (desatualizado pós-execução) → substituir por ponteiro a `AGENTS.md` e `docs/governance/`

### 3.1 Executar a aplicação (rascunho de conteúdo)

```markdown
## Executar a aplicação

Pré-requisito opcional para servidor local: Node.js ≥ 18.

1. Abra um terminal na raiz do repositório.
2. Execute: `npx --yes serve .`
3. Abra no browser a URL indicada (ex.: http://localhost:3000).

Alternativa: abrir `index.html` diretamente no browser (`file://`).
Se os módulos ES não carregarem, use a opção com `serve`.
```

### 3.2 Testes

```markdown
## Testes

Pré-requisitos: Node.js ≥ 18 e npm.

1. `npm install`
2. `npm test`

Deve encerrar com exit code 0 (Vitest — funções de saudação e storage).
```

### 3.3 Estrutura do produto

```text
index.html          ← UI (markup)
src/
  main.js           ← wire DOM / eventos
  greeting.js       ← lógica pura (saudação / normalize)
  storage.js        ← persistência localStorage
  styles.css        ← identidade visual
tests/
  greeting.test.js
  storage.test.js
package.json        ← script "test"
```

---

## 4. Passos de implementação

1. Editar `README.md` conforme § 3.
2. Conferir que comandos citados batem com `package.json`.
3. Auto Review: passos numerados; pré-requisitos; lógica vs UI indicados.
4. `npm test` regressão (sem mudança de código).

---

## 5. Critérios de verificação (DoD)

- [x] README com passos para ver a página funcionando
- [x] Comando de teste e pré-requisitos listados
- [x] Estrutura de diretórios do app documentada (lógica vs UI)
- [x] `npm test` exit 0

---

## 6. Fora deste plano

- CI/CD, deploy, hospedagem cloud
- Alterar copy da app ou CSS
- Duplicar `AGENTS.md` no README

---

## 7. Aprovação

| Papel | Decisão | Data | Observações |
|-------|---------|------|-------------|
| Analista | ☑ Revisado / autorizado | 2026-08-03 | Seguir implementação |
| Arquiteto | Rascunho entregue | 2026-08-03 | |

**Após autorização:** implementar T-05 → Auto Review → evidenciar DoD → registrar gate. MVP documentado completo.
