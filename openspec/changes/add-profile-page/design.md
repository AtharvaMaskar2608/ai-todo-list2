## Context

The todo app (`ai-todo-list2`) is greenfield — the frontend stack is defined in
`docs/project_context.md` (HTML5 + Tailwind via CDN + vanilla JS, Inter font,
rounded cards, violet→sky→cyan gradient) but no `frontend/` code exists yet. This
change adds a display-only profile page showing a hardcoded name and username. It
must obey the parallel-workflow rules in `CLAUDE.md`: a declared `## Files
touched` contract, disjoint ownership from the core todo frontend, and no
quarantined-file claims.

The design decision to keep this static (no backend/DB/auth) was made explicitly
with the user; auth is a much larger, foundational effort and is out of scope.

## Goals / Non-Goals

**Goals:**
- Render a single user's name and username from one hardcoded config constant.
- Zero backend, database, or network dependency for the displayed values.
- Own only new files; never touch the core todo frontend files, so this can be
  built in parallel with the todo app.
- Match the app's visual language and be responsive.

**Non-Goals:**
- User accounts, login/signup, sessions, password handling.
- A `users` table or any `/profile` (or other) backend endpoint.
- Editing the profile from the UI, avatars, or multi-user support.
- Modifying `index.html` (only linking to it).

## Decisions

**Decision: Two dedicated files, not a merge into the todo frontend.**
Implement as `frontend/profile.html` + `frontend/profile.js`. Rationale: the core
todo frontend files (`index.html`, `script.js`, `style.css`) do not exist yet and
belong to a separate change; owning separate files keeps ownership disjoint per
CLAUDE.md so both can be built in parallel with no file overlap.
- *Alternative considered:* a single self-contained HTML file with inline JS.
  Rejected because a separate `profile.js` isolates the `PROFILE` config constant
  as the single, obvious source of truth (matches the spec's "driven only by the
  config constant" requirement) and mirrors the app's `html + js` split.

**Decision: Config constant as the single source of truth.**
`frontend/profile.js` exports/defines `const PROFILE = { name, username }` and a
render step writes those values into placeholder elements by `id`. Rationale:
one edit point; no backend, storage, or URL parsing to override it.
- *Alternative considered:* hardcoding text directly in the HTML. Rejected — it
  scatters the values and makes the "edit the constant, reload, see the change"
  scenario weaker.

**Decision: Username normalization in the render step.**
The render logic ensures exactly one leading `@` (strip a leading `@` from the
config value if present, then prepend `@`). Rationale: satisfies the "not
duplicated when the value already begins with @" scenario regardless of how the
constant is written.

**Decision: Reuse existing CDNs for Tailwind + Inter.**
Load Tailwind and Inter from the same CDNs the app already uses. No new
dependency, no build step.

**Decision: Static back link to `index.html`.**
A plain anchor to `index.html` provides navigation without this change owning or
editing that file (it may not exist yet; the link simply 404s until the todo app
lands, which is acceptable for a parallel build).

## Risks / Trade-offs

- **Back link target may not exist yet** (todo app frontend unbuilt) → Acceptable;
  the link is inert until `index.html` lands. No code coupling is introduced.
- **Hardcoded identity is not "real" personalization** → Intentional and agreed;
  this is a display-only surface and a seam for future account work, not auth.
- **CDN dependency for Tailwind/Inter** → Same trade-off the whole app already
  accepts per `docs/project_context.md`; no new risk introduced by this change.

## Migration Plan

Additive, new files only — nothing to migrate. Rollback = delete
`frontend/profile.html` and `frontend/profile.js`; no other file is affected.

## Open Questions

- None. Scope, data source (static/hardcoded), and file ownership are settled.
