# Parallel workflow rules

Specs come first: every change starts as an OpenSpec proposal (`/opsx:propose`)
before any implementation. Proposals are written to be built in parallel — one
change, one worktree, one agent — and these rules are what makes that safe.

## 1. Ownership — declared before anything runs
- Every `proposal.md` MUST contain a `## Files touched` section listing every
  file and directory the change will create or modify. This is a contract:
  the implementation may not exceed it, and the evaluator treats any file
  outside it as a high-severity finding.
- **Quarantined paths** — lockfiles (`package-lock.json` etc.), migrations,
  CI config, and root config files — belong to no change by default. A change
  may touch one only if its proposal names it explicitly under `## Files
  touched (quarantined)`, and at most one active change may claim a given
  quarantined file at a time.

## 2. Contracts — pinned before fan-out
- Every function or endpoint a change **exposes** MUST be specified in its
  proposal: name, parameters with types, return shape, and error shape. For
  HTTP endpoints: method, path, request body, response body, error envelope,
  status codes. Prose like "an endpoint for tags" is not a contract;
  `GET /tasks?tag=<string> → { todos: Todo[] }` is.
- Shared types, interfaces, and API schemas that more than one change will
  consume are their own foundational change, **built and merged to main
  before fan-out**. Siblings then code against main, not against a promise.
- A task that depends on a contract not yet on main MUST NOT enter a parallel
  wave — it runs after the contract lands, or sequentially behind it.

## 3. Conflict check — after every new proposal
After writing or editing any proposal, re-read the `## Files touched` and
contracts of **every other active change** in `openspec/changes/` and report:
- **Overlap:** any file claimed by two active changes.
- **Contract drift:** any interface this proposal consumes that another
  proposal defines differently, or that isn't on main yet.
- For each conflict, propose the cheapest resolution in order of preference:
  (a) rescope this proposal to avoid the file, (b) extract the shared piece
  into a new foundational change both depend on, (c) sequence the two changes.
  Prefer updating the newer proposal over the older one, and say what changed.
Never silently proceed past a known overlap — surfacing it IS the deliverable.

## 4. Done means demonstrable
Every `tasks.md` MUST end with a `## Done when` section stating:
- the exact test command (here: `npm test`) and that it passes,
- one observable behavior a reviewer can trigger to see the change working,
- confirmation that no file outside `## Files touched` was modified
  (`git diff --stat <base>` is the check).
"All tasks checked" is a claim; `## Done when` is the proof standard the
spec-evaluator agent verifies against.

## 5. The parallelization plan
Once two or more changes are active, generate or refresh `openspec/PLAN.md`
before anyone runs `/opsx:apply`:
- **Wave 0 (serial):** foundational changes — contracts, seams, quarantined-file
  changes. Built, evaluated, and merged to main one at a time.
- **Wave 1..n (parallel):** changes whose ownership is disjoint and whose
  dependencies are all in earlier waves. Per change list: depends-on, files
  owned, and the worktree command
  (`git worktree add -b <change-id> .claude/worktrees/<change-id> <base>`).
- A dependency cycle stops the plan: a cycle means the proposals are
  mis-scoped — fix the proposals, not the schedule.
- End with the merge order: after each wave, run the spec-evaluator on every
  change, merge approvals one at a time, and have remaining worktrees merge
  main before continuing.
