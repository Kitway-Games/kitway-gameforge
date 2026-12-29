# Repository Architecture

Kitway GameForge separates intelligence, standards, reusable code, verification, and platform delivery into five layers:

```mermaid
flowchart TD
    A[1. Intelligence Layer<br/>.agents/skills 70 Specialists + config/routing] --> B[2. Knowledge Layer<br/>standards/ 30 + knowledge/ 10 engines + blueprints/ 30]
    B --> C[3. Implementation Layer<br/>modules/ TS + templates/ 12 + pipelines/ + tools/]
    C --> D[4. Verification Layer<br/>tests/ + benchmarks/ 12 + evals/ 224 + scripts/]
    D --> E[5. Delivery & Maintenance Layer<br/>platforms/ kitway + cloudflare + integrations/ + .github/]
```
