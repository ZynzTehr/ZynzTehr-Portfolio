# ZynzTehr-Portfolio Agent Configuration

## Design and verification contract

- Read `client/DESIGN.md` before changing visual layout, motion choreography, copy, or WebGL2 shader configuration.
- Run `npm --prefix client run check && npx --prefix client tsc -b client && SKIP_REPO_SYNC=1 npm --prefix client run build` to verify changes locally.

## Agent skills

### Issue tracker

Issues, specs, and wayfinder maps are tracked in GitHub Issues on `ZynzTehr/ZynzTehr-Portfolio` via `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role triage label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout anchored by `client/DESIGN.md`, plus optional root `CONTEXT.md` and `docs/adr/`. See `docs/agents/domain.md`.
