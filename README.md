# software-architecture

## Goal
Learn software architecture from first principles by implementing
core OOP metrics and concepts manually.

## Day 1
[Day 1 Notes](src/day1/notes.md)
- WMC (Weighted Methods per Class)
- DIT (Depth of Inheritance Tree)
- NOC (Number of Children)
- CBO (Coupling Between Objects)
- RFC (Response For a Class)
- LCOM (Cohesion)

## Day 2
[Day 2 Notes](src/day2/notes.md)
- Ce (Efferent Coupling)
- Ca (Afferent Coupling)
- Instability (I = Ce / (Ca + Ce))
- Dependency Graph (import-based, AST parsed)
- Fragile Base Class problem
- Composition over Inheritance

## Day 3
[Day 3 Notes](src/day3/notes.md)
- Cyclomatic Complexity (CC)
- Control Flow Graphs (CFG)
- Basis Path Testing
- Impossible Paths (Path Sensitization)
- Cognitive Complexity vs Cyclomatic Complexity
- Control-flow readability and testability analysis

## Day 4
[Day 4 Notes](src/day4/notes.md)
- Invariance, Covariance, and Contravariance
- Array covariance and mutability pitfalls
- Structural typing and domain safety
- Type-safe API design using readonly boundaries

## Day 5
[Day 5 Notes](src/day5/notes.md)
- Halstead Metrics (token-based complexity)
- Maintainability Index (MI)
- Impact of verbosity, LOC, and control flow on maintainability
- Unification of architectural, control-flow, and design metrics


## Resources

- [Coupling Metrics: Afferent and Efferent Coupling](https://www.entrofi.net/coupling-metrics-afferent-and-efferent-coupling/)
- [TypeScript Handbook: Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
- [Clean Code: Cognitive Complexity (SonarQube)](https://medium.com/@himanshuganglani/clean-code-cognitive-complexity-by-sonarqube-659d49a6837d)
- [Halstead Metrics: Software Engineering Guide](https://www.geeksforgeeks.org/software-engineering/software-engineering-halsteads-software-metrics/)
- [Maintainability Index Explained](https://www.sourcery.ai/blog/maintainability-index)
- [Understanding Variance in TypeScript: Covariant, Contravariant, Invariant, Bivariant](https://dev.to/nyaomaru/understanding-variance-in-typescript-flow-covariant-contravariant-invariant-bivariant-4fbi)
