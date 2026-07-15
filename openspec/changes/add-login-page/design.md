## Context

The Todo app (see `docs/project_context.md`) is a vanilla HTML/CSS/JS frontend
with a FastAPI backend. There is currently no login surface. This change adds a
minimal, self-contained login page. It is deliberately small: frontend-only,
new files only, no backend and no real authentication. The point is to
establish the sign-in UI as a seam that a later change can wire to a real
`/auth` endpoint.

The project's stated frontend conventions: plain HTML5, vanilla ES6+ JS (no
frameworks — no React/Vue/jQuery), Inter via Google Fonts, rounded design,
soft shadows, gradient background. This change stays within those conventions
but keeps CSS hand-written and page-scoped rather than pulling in the full
Tailwind setup, to keep the change tiny and dependency-free.

## Goals / Non-Goals

**Goals:**
- A working, good-looking login screen using only HTML, CSS, and vanilla JS.
- Client-side required-field validation with clear inline feedback.
- Disable-on-submit and a pending state so the interaction feels real.
- Visual alignment with the project's design language.
- Zero new runtime dependencies and zero changes to existing files.

**Non-Goals:**
- Real credential verification, sessions, tokens, or cookies.
- A backend `/auth` endpoint (explicitly a later change).
- Redirecting into the task app on success.
- "Remember me", password reset, sign-up, or social login.
- Integrating Tailwind or a build step.

## Decisions

- **Three page-scoped files (`login.html` / `login.css` / `login.js`) instead
  of one inline file.** Rationale: matches the project's existing
  `index.html` / `style.css` / `script.js` separation and keeps each concern
  reviewable. Alternative considered: a single self-contained HTML file — fewer
  files, but diverges from project structure and mixes concerns.

- **Hand-written CSS, not Tailwind CDN.** Rationale: the page needs a handful of
  rules; pulling the Tailwind CDN for one screen is heavier than the styling it
  produces, and the change stays dependency-free. The visual tokens (gradient,
  Inter, rounded, soft shadow, indigo primary) are copied by value from
  `project_context.md` so it still looks on-brand. Alternative: Tailwind CDN —
  consistent utility classes, but adds a network dependency for a one-screen
  change.

- **Stubbed submit handler.** Rationale: the proposal scopes out real auth. The
  handler validates, disables the button, shows a pending state, then reports a
  stubbed success. Using a resolved microtask/short delay (no timers that block
  tests) keeps it demonstrable. Alternative: fire a real `fetch` to a
  placeholder URL — rejected, it would fail loudly and implies backend scope.

- **`handleLogin` reads values via `event.target` / `FormData`, guards on
  `.trim()`.** Rationale: whitespace-only input should count as empty. The
  handler always calls `event.preventDefault()` so the browser never does a
  native GET/POST navigation.

## Risks / Trade-offs

- **[Stub could be mistaken for real auth]** → The success message and code
  comments state clearly that no authentication occurs; the spec has an explicit
  "no backend call is made" scenario.
- **[Hand-written CSS drifts from the eventual Tailwind design system]** → Only
  the login page is affected and the tokens are copied from the documented
  palette; a later change can restyle it when the app shell is built.
- **[No automated DOM test harness exists in the repo yet]** → "Done when" relies
  on `npm test` (project's stated command) plus a manual browser check of the
  observable behaviors; the validation logic is written to be easy to unit-test
  if a harness is added later.

## Migration Plan

Not applicable — additive, new files only. Rollback is deleting the three new
`frontend/login.*` files; nothing else references them.

## Open Questions

- Where should a successful login navigate? Deferred to the change that adds
  real auth — this page only reports success inline.
