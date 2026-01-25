# Day 4 — Type Systems & Variance

## Objective
Understand how type systems enforce correctness and how variance, mutability,
and structural typing can introduce subtle bugs in large systems.

---

## Key Concepts

- **Invariance**
  - Generic types are invariant by default.
  - Prevents unsafe substitution of related types.

- **Covariance**
  - Allows substituting a more specific type.
  - Arrays in TypeScript are covariant but unsafe due to mutability.

- **Contravariance**
  - Applies to function parameters.
  - A function accepting a broader type can safely replace one expecting a narrower type.

- **Structural Typing**
  - Type compatibility is based on shape, not meaning.
  - Can cause domain-level bugs when different concepts share the same structure.

---

## Key Learnings

- Mutability is the main source of variance-related bugs.
- `readonly` boundaries make covariance safe.
- Function parameters are contravariant; return types are covariant.
- Structural typing needs reinforcement (e.g., branded types) to preserve domain semantics.
- API design should restrict exposure of mutable data.

---

## Outcome

Gained a deep understanding of how TypeScript’s type system works in practice and
how proper variance handling and stricter type contracts prevent subtle runtime errors.
