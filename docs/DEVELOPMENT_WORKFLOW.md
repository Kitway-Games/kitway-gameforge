# Master Game Development Workflow

```mermaid
flowchart TD
    A[User Request] --> B[Research & Originality]
    B --> C[Core Loop & GDD]
    C --> D[Engine Comparison & Slice]
    D --> E[Architecture & Budgets]
    E --> F[Art Direction & Asset Pipeline]
    F --> G[Gameplay & Polish]
    G --> H[Progressive Loading & Mobile]
    H --> I[Automated QA]
    I --> J[Performance Profiling]
    J --> K{Gates Satisfied?}
    K -->|No| L[Fix Bottlenecks & Defects]
    L --> I
    K -->|Yes| M[Package & Final Release Audit]
    M --> N[Source + ZIP + Reports]
```
