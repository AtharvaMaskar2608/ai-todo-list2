## Why

The todo app has no place that identifies who is using it. A simple, static
profile page that shows the user's name and username gives the app a personal
identity surface and a natural home for future account features — without
pulling in the weight of accounts, sessions, or a database before they're
needed.

## What Changes

- Add a standalone **profile page** (`frontend/profile.html`) that displays the
  current user's **name** and **username**.
- The displayed values come from a single hardcoded config constant in
  `frontend/profile.js` (e.g. name `"Atharva Maskar"`, username `"@atharva"`).
  There is no backend, no database, and no authentication.
- Style it with the existing frontend stack — HTML5 + Tailwind CSS (CDN) +
  vanilla JS — matching the design language in `docs/project_context.md`
  (Inter font, rounded cards, soft shadows, violet→sky→cyan gradient).
- Provide a back link to the main todo app (`index.html`) so the page is
  reachable/leaveable, without owning or modifying `index.html`.

Non-goals (explicitly out of scope): user accounts, login/signup, sessions,
password handling, editing the profile, a `users` database table, and any
`/profile` or other backend endpoint. This is display-only.

## Capabilities

### New Capabilities
- `user-profile`: A static, display-only profile page that renders a single
  hardcoded user's name and username using the frontend stack.

### Modified Capabilities
<!-- None. No existing capability's requirements change. This change adds a
     self-contained page and does not alter the todo CRUD, AI assistant, or any
     other behavior described in docs/project_context.md. -->

## Impact

- **New files only.** No existing file is modified. The main todo app frontend
  files (`frontend/index.html`, `frontend/script.js`, `frontend/style.css`) are
  **not** touched, so this change is disjoint from the (not-yet-built) core
  todo frontend and can be built in parallel with it.
- No backend, dependency, or database impact. Tailwind and Inter load from the
  same CDNs already used by the app.

## Files touched

- `frontend/profile.html` — new; the profile page markup (Tailwind via CDN).
- `frontend/profile.js` — new; the hardcoded `PROFILE` config constant and the
  render logic that injects name/username into the page.

<!-- Conflict check (CLAUDE.md rule 3): openspec/changes/ contains no other
     active change at proposal time, so there is no file overlap and no contract
     drift with any sibling. This change owns only the two new files above and
     claims no quarantined path. -->
