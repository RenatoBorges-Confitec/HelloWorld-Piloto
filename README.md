# Hello World — Piloto Metodologia

Projeto **fictício** para validar a metodologia de equipe (Gestor · Analista · IA) com perfil **`git-only`**.

| Campo | Valor |
|-------|--------|
| Perfil | `team` |
| Backlog | `git-only` — `docs/backlog/` + PBM-Tracker |
| Repositório | [GitHub](https://github.com/RenatoBorges-Confitec/HelloWorld-Piloto) (privado) |

## Executar a aplicação

Pré-requisito opcional para servidor local: **Node.js ≥ 18**.

1. Abra um terminal na raiz do repositório.
2. Execute: `npx --yes serve .`
3. Abra no browser a URL indicada (ex.: `http://localhost:3000`).

**Alternativa:** abrir `index.html` diretamente no browser (`file://`). Se os módulos ES não carregarem, use a opção com `serve`.

## Testes

Pré-requisitos: **Node.js ≥ 18** e npm.

1. `npm install`
2. `npm test`

A suite Vitest deve encerrar com exit code 0 (funções de saudação e persistência).

## Estrutura do produto

```text
index.html              ← UI (markup)
src/
  main.js               ← wire DOM / eventos
  greeting.js           ← lógica pura (saudação / normalize)
  storage.js            ← persistência localStorage
  styles.css            ← identidade visual
tests/
  greeting.test.js
  storage.test.js
package.json            ← script "test"
vitest.config.js
```

## Estrutura da metodologia

```text
docs/
  PRD-*.md                    ← especificação (fonte da verdade)
  product-backlog-master.md   ← export gerado na publicação
  backlog/                    ← fragmentos + manifest.json
  plans/                      ← planos técnicos (execução)
  governance/                 ← gates e log do piloto
presentation/offline/
  PBM-Tracker.html            ← portal offline do Gestor
AGENTS.md                     ← regras da metodologia embarcadas
project-config.json
```

## Referências

- Metodologia: `AGENTS.md`
- Handoff e log: `docs/governance/`
- Tracker: `presentation/offline/PBM-Tracker.html`
