# Domain Docs

How engineering skills consume domain and design documentation in `ZynzTehr-Portfolio`.

## Before exploring, read these

- **`client/DESIGN.md`**: canonical creative-direction brief, typography/palette tokens, motion invariants, and WebGL2 shader boundaries for `work.jorgebucio.com`.
- **`CONTEXT.md`** at the repo root (if created later via `/domain-modeling`).
- **`docs/adr/`**: architecture decision records touching the area under change (if present).

If `CONTEXT.md` or `docs/adr/` do not exist yet, proceed silently without creating placeholder files upfront.

## File structure

Single-context repository:

```text
/
├── AGENTS.md
├── README.md
├── docs/
│   ├── adr/                (created lazily when ADRs are recorded)
│   └── agents/
│       ├── domain.md
│       ├── issue-tracker.md
│       └── triage-labels.md
└── client/
    ├── DESIGN.md
    └── src/
```

## Vocabulary and design alignment

Use the established vocabulary in `client/DESIGN.md` and `README.md` (`Prologue`, `Orbital Showcase`, `ProjectStage`, `Repository Index`, `CardMediaPreview`). Flag any proposed change that conflicts with `client/DESIGN.md` explicitly rather than overriding it silently.
