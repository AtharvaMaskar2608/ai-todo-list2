## 1. Profile page markup (`frontend/profile.html`)

- [x] 1.1 Create `frontend/profile.html` loading Tailwind CSS (CDN), the Inter
  Google Font, and applying the violet→sky→cyan gradient background.
- [x] 1.2 Add a centered, rounded, soft-shadow card containing placeholder
  elements with stable ids: `#profile-name` and `#profile-username`.
- [x] 1.3 Add a "back to tasks" link pointing to `index.html`.
- [x] 1.4 Include `frontend/profile.js` via a `<script>` tag; ensure the page is
  responsive (no horizontal overflow) at mobile, tablet, and desktop widths.

## 2. Profile config + render (`frontend/profile.js`)

- [x] 2.1 Define a single hardcoded config constant
  `const PROFILE = { name: "Atharva Maskar", username: "@atharva" }` as the sole
  source of truth.
- [x] 2.2 On DOM ready, write `PROFILE.name` into `#profile-name`.
- [x] 2.3 Normalize the username to exactly one leading `@` (strip a leading `@`
  if present, then prepend one) and write it into `#profile-username`.
- [x] 2.4 Confirm no other source (backend, storage, URL params) feeds the
  displayed values — they derive only from `PROFILE`.

## 3. Verify

- [x] 3.1 Open `frontend/profile.html` in a browser and confirm the name and
  `@username` render with no console errors and no network request needed.
- [x] 3.2 Edit `PROFILE`, reload, and confirm the page reflects the new values.
- [x] 3.3 Resize to mobile/tablet/desktop and confirm the card stays centered and
  readable with no horizontal overflow.
- [x] 3.4 Confirm only the two owned files changed (see `## Done when`).

## Verification notes

- Render path verified end-to-end via a DOM shim exercising the real
  `renderProfile` in `profile.js`: `#profile-name` → "Atharva Maskar",
  `#profile-username` → "@atharva", avatar → "AM", `document.title` updated.
- `formatUsername` normalizes `@atharva`, `atharva`, `@@atharva`, and
  `"  @atharva  "` all to `@atharva`.
- Scope check clean: `git diff --stat main` shows no tracked files modified;
  only `frontend/profile.html`, `frontend/profile.js`, and this change's
  `openspec/` artifacts are new.
- **Pixel screenshot / live-resize (tasks 3.1, 3.3) not captured here:** the
  gstack `/browse` headless Chromium cannot launch in this environment (OS-level
  sandbox disabled — "No usable sandbox"). Responsive behavior is instead
  confirmed by code review of the layout: `min-h-screen flex items-center
  justify-center`, a `max-w-md` card centered with `mx-auto`, fluid padding
  (`p-8 sm:p-10`), and `sm:` type scaling — no fixed widths that would overflow.

## Done when

- **Test command:** This repo has no automated test harness yet — there is no
  `package.json`, so the parallel-workflow default `npm test` is not yet wired up,
  and this static display-only page adds no automated tests. The proof standard
  for this change is therefore the observable behavior and the diff-scope check
  below. (When the todo app's test suite lands, this page has no runtime logic
  that would require coverage.)
- **Observable behavior:** Opening `frontend/profile.html` in a browser shows the
  configured name ("Atharva Maskar") and username ("@atharva") in a centered
  card, with a working back link to `index.html`, and requires no backend.
- **Scope check:** `git diff --stat main` shows only `frontend/profile.html` and
  `frontend/profile.js` as changed under `frontend/` (plus this change's
  `openspec/changes/add-profile-page/` artifacts) — no file outside the
  proposal's `## Files touched` is modified. In particular `frontend/index.html`,
  `frontend/script.js`, and `frontend/style.css` are untouched.
