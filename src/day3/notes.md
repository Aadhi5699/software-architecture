# Day 3 — Control Flow & Complexity

## Objective
Understand how control flow affects code complexity, testability, and readability.

---

## Key Concepts

- **Cyclomatic Complexity (CC):**  
  Measures the number of independent execution paths in a function.  
  Higher CC ⇒ more test cases and higher bug risk.

- **Control Flow Graph (CFG):**  
  Visual representation of execution paths using nodes (code blocks) and edges (branches).

- **Basis Path Testing:**  
  Minimum number of test cases equals Cyclomatic Complexity.

- **Impossible Paths (Path Sensitization):**  
  CC may count logically unreachable paths; these represent dead logic, not real complexity.

- **Cognitive Complexity:**  
  Measures how hard code is for humans to understand.  
  Reduced by flattening logic and using early returns.

---

## Key Learnings

- High CC makes code harder to test.
- Deep nesting increases cognitive complexity.
- Two functions can have the same CC but very different readability.
- Early returns and flat control flow improve maintainability.

---

## Outcome

Learned to reason about execution paths, testing effort, and human readability to write
simpler, more maintainable control flow logic.
