## Why

The Todo app currently has no entry point that gates access — the task UI is
reachable directly with no notion of a signed-in user. Before any real
authentication or per-user data can exist, the app needs a login surface. This
change delivers the smallest useful first step: a basic, self-contained login
screen so the sign-in flow and its UI exist and can be built on later.

## What Changes

- Add a standalone login page (`frontend/login.html`) with a username field, a
  password field, and a login button.
- Add page-scoped styles (`frontend/login.css`) that follow the project's design
  language (Inter font, rounded corners, soft shadows, gradient background).
- Add page-scoped behavior (`frontend/login.js`): required-field validation,
  disable-the-button-while-submitting, and an inline message area for
  error/success feedback.
- The login handler is **stubbed** in this change — it validates input and
  simulates a submit; it does **not** call a real backend auth endpoint. Wiring
  to a real `/auth` endpoint is explicitly out of scope and left to a later
  change.

Non-goals: real credential verification, sessions/tokens, backend auth
endpoints, "remember me", password reset, or redirect into the task app.

## Capabilities

### New Capabilities
- `login-page`: A frontend-only login screen (markup, styling, and client-side
  behavior) that collects a username and password, validates them on the
  client, and reports success/failure through an inline message area via a
  stubbed submit handler.

### Modified Capabilities
<!-- None. No existing spec requirements change. -->

## Impact

- **New files only** — no existing file is modified. See `## Files touched`.
- No new runtime dependencies (plain HTML/CSS/vanilla JS; Inter loaded via the
  same Google Fonts CDN the project already uses).
- No backend, database, or API impact in this change.

## Files touched

Every file this change may create or modify (contract — implementation may not
exceed this list):

- `frontend/login.html` (create) — login page markup.
- `frontend/login.css` (create) — login page styles.
- `frontend/login.js` (create) — client-side validation + stubbed submit.

No quarantined paths (lockfiles, migrations, CI config, root config) are
touched, so there is no `## Files touched (quarantined)` section.

## Contracts exposed

This change exposes no HTTP endpoints and no cross-change shared types. The only
exposed surface is internal page behavior in `frontend/login.js`:

- `handleLogin(event: SubmitEvent) → void` — form submit handler. Reads
  `username` and `password` from the form. On empty username or empty password:
  prevents submit, shows an inline error message, leaves the button enabled. On
  both present: prevents default, disables the button, shows a "Signing in…"
  state, then (stub) shows an inline success message and re-enables the button.
  Returns nothing; all effects are on the DOM. Makes no network calls.

These functions are page-local (not imported by any other change), so they are
not a shared contract that siblings depend on.
