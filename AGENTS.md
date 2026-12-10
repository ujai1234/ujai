# Software Blueprint — Codex Engineering Instructions

## Mission
Build a local-first AI PRD and full-stack software planning workspace. The product turns an idea into structured PRD, UX planning, architecture, roadmap, phase/feature/subfeature/task hierarchy, acceptance criteria, dependencies, and evaluation gates.

## Current direction
Backend-first. Do not start the roadmap canvas/frontend until backend contracts and persistence are stable.

## Stack
- Node.js 22
- TypeScript (strict)
- Fastify
- PostgreSQL
- Drizzle ORM
- Zod
- OpenAI API via a dedicated planner adapter
- Vitest
- Docker Compose

## Architecture rules
Use layers: routes -> application/service -> domain/evaluation -> repository/database. Keep OpenAI calls outside domain logic. Persist project state in PostgreSQL; chat history is never the source of truth. Validate every write at the API boundary with Zod.

## Core hierarchy
Project -> Requirement -> Feature -> Subfeature -> Screen/API/Entity -> Phase -> Task -> Acceptance Criteria -> Evaluation.

Every important task must be traceable to a requirement and feature. Dependencies must be explicit and acyclic.

## Evaluation
Use deterministic checks first, AI review second. Supported statuses: NOT_READY, INCOMPLETE, READY_WITH_RISKS, READY, DONE_UNVERIFIED, DONE_VERIFIED, BLOCKED. Never mark DONE_VERIFIED from a manual status alone.

## Backend phases
1. Foundation: project persistence, schema, API shell, AI adapter.
2. PRD: requirements, features, mappings, business rules.
3. UX planning: journeys, screens, UI states, UX readiness.
4. Architecture: components, entities, API contracts, security boundaries.
5. Roadmap/tasks: phases, task decomposition, dependencies, acceptance criteria.
6. Evaluation: task/feature/phase readiness and blocker reporting.
7. Change impact/export.

## Definition of Done for backend tasks
- schema/API contract defined
- authorization implications considered
- validation implemented
- errors structured
- tests cover success + important failure paths
- migrations are repeatable
- no fabricated project data
- README/API docs updated when contract changes

## Codex workflow
Inspect existing code before editing. Make focused changes. Run typecheck/tests. Report exact commands and results. If a dependency or business decision is missing, mark it explicitly rather than inventing it.
