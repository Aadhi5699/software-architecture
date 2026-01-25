# Day 5 — Maintainability & Halstead Metrics

## Objective
Understand how code maintainability can be quantified by combining
size, complexity, and verbosity into holistic metrics.

---

## Key Concepts

- **Halstead Metrics**
  - Treat code as a collection of tokens (operators and operands)
  - More tokens ⇒ higher mental effort
  - Verbose code increases complexity even if logic is simple

- **Maintainability Index (MI)**
  - Composite metric derived from:
    - Halstead Volume
    - Cyclomatic Complexity
    - Lines of Code (LOC)
  - Higher MI ⇒ easier to maintain

---

## Key Learnings

- Verbosity directly impacts maintainability.
- Flat control flow improves MI.
- Same logic can have very different maintainability scores.
- Maintainability is an outcome of decisions made in architecture, logic, and design.

---

## Limitations

- Halstead ignores code structure.
- Maintainability Index is a summary signal, not a replacement for analysis.
- Metrics must be interpreted, not blindly followed.

---

## Outcome

Learned how architectural choices, control flow, and code clarity combine
to determine long-term maintainability.
