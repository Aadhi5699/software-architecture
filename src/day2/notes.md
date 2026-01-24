# Day 2 — Coupling & Instability

## Objective
Analyze system-level architecture by measuring module coupling and instability using
static analysis of TypeScript imports.

---

## Metrics Used

- **Ce (Efferent Coupling):** Number of outgoing dependencies (`import` statements)
- **Ca (Afferent Coupling):** Number of incoming dependencies (files importing this module)
- **Instability (I):**  
  `I = Ce / (Ca + Ce)`

File: coordinator.ts
  Ce (Efferent Coupling): 3
  Ca (Afferent Coupling): 0
  Instability (I): 1.00
---

## Output Interpretation

- `auth.ts`, `database.ts`, `emailer.ts`
  - Ce = 0, Ca = 1, I = 0.00  
  - Stable, reusable service modules

- `coordinator.ts`
  - Ce = 3, Ca = 0, I = 1.00  
  - Highly unstable orchestration module (expected and correct)

---

## Key Learnings

- Imports define architectural coupling
- Stable modules should have low instability
- Orchestration modules are unstable by design
- Composition reduces fragility compared to inheritance

---

## Outcome

Built an AST-based dependency graph to objectively identify stable and unstable
modules using coupling and instability metrics.
