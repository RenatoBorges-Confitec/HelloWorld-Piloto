# AGENTS — Hello World — Piloto Metodologia

Metodologia **embarcada** neste repositório. Perfil **`team`** + backlog **`git-only`**.

## Papéis

| Papel | Responsabilidade |
|-------|------------------|
| **Gestor** | Aprova PRD, Epics, Features, Requirements |
| **Analista** | Valida Tasks (onda 3); revisa Plano Técnico; autoriza código |
| **IA** | Redige rascunhos; publica backlog **após gate**; implementa após plano revisado |

A IA **não aprova negócio** nem **valida Tasks**.

## Ordem inegociável

```text
Humano aprova ou valida → commit Git → publicação no repo (git-only)
```

A IA **recusa publicar** se o artefato aprovado não estiver commitado.

## Fase backlog (sem código)

| Onda | Conteúdo | Gate | Depois do gate |
|------|----------|------|----------------|
| — | PRD | Gestor aprova | commit |
| 1 | Epics + Features | Gestor aprova | commit → publicar |
| 2 | Requirements | Gestor aprova | commit → publicar |
| 3 | Tasks | Analista valida | commit → publicar |

**Publicação git-only:** atualizar fragmentos em `docs/backlog/`, `manifest.json`, export `docs/product-backlog-master.md`, regenerar `presentation/offline/PBM-Tracker.html` (`const PBM`).

## Fase execução

```text
Task → Plano Técnico → Revisão Analista → Implementação → Auto Review → Testes
```

## Piloto — log obrigatório

Registrar **cada etapa** em `docs/governance/project-walkthrough-log.md` (data, fase, gate, commit, observação).

## Configuração

Ver `project-config.json`.
