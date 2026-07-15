## 1. Markup — `frontend/login.html`

- [x] 1.1 Create `frontend/login.html` with a semantic `<form>` containing a
  labeled username input (`id="username"`, `name="username"`,
  `autocomplete="username"`) and a labeled password input (`id="password"`,
  `name="password"`, `type="password"`, `autocomplete="current-password"`).
- [x] 1.2 Add a submit button labeled "Log in" (`id="login-btn"`) and an empty
  inline message area (`id="message"`, `role="status"`, `aria-live="polite"`).
- [x] 1.3 Load the Inter font from Google Fonts and link `login.css` and
  `login.js` (defer) from the page head.

## 2. Styles — `frontend/login.css`

- [x] 2.1 Apply the project design tokens: gradient background
  (violet→sky→cyan), Inter font, indigo-600 primary button, rounded corners,
  soft shadow on a centered card.
- [x] 2.2 Style inputs, labels, the button (including `:disabled` and hover
  states), and the message area (with error vs. success color variants).
- [x] 2.3 Ensure the card is responsive and remains centered/readable at mobile
  widths (single column, comfortable touch targets).

## 3. Behavior — `frontend/login.js`

- [x] 3.1 Implement `handleLogin(event)`: call `event.preventDefault()`, read and
  `.trim()` username/password.
- [x] 3.2 Validate required fields — if username empty, show the username-required
  error and return with the button still enabled; likewise for password.
- [x] 3.3 On valid input, disable `#login-btn`, set its label to "Signing in…",
  clear prior messages, then (stub) resolve and show an inline success message
  and re-enable the button. Make no network request.
- [x] 3.4 Attach `handleLogin` to the form's `submit` event.

## 4. Verify

- [x] 4.1 Open `frontend/login.html` in a browser and confirm each spec scenario:
  empty-username error, empty-password error, valid submit shows pending then
  success, button re-enables, and no network request is made (check devtools
  Network tab).
- [x] 4.2 Run `npm test` and confirm it passes.
- [x] 4.3 Confirm no file outside `## Files touched` changed:
  `git diff --stat main`.

## Done when

- **Test command passes:** `npm test` runs and passes. (If the repo has no test
  runner configured yet, this task's owner adds no product regression and
  records that `npm test` is a no-op/absent; the observable behavior below is
  the primary acceptance gate for this frontend-only change.)
- **Observable behavior a reviewer can trigger:** open `frontend/login.html`,
  click "Log in" with an empty password → an inline "password is required" error
  appears and the button stays enabled; fill both fields and click "Log in" →
  the button disables and shows "Signing in…", then an inline success message
  appears and the button re-enables, with **no** network request in the devtools
  Network panel.
- **No out-of-scope changes:** `git diff --stat main` shows only
  `frontend/login.html`, `frontend/login.css`, and `frontend/login.js` (plus the
  `openspec/changes/add-login-page/` artifacts). Any other changed file is a
  defect.

## Verification notes (how each check actually ran)

- **4.1** The headless browser (`/browse`) could not launch Chromium in this
  environment (`No usable sandbox!` — unprivileged user namespaces disabled).
  Instead, the shipped `frontend/login.js` was loaded into a minimal DOM stub
  under Node and driven through every spec scenario: all 14 assertions passed
  (empty-both → "Username is required." + button enabled; username-only /
  whitespace password → "Password is required."; both filled → button disables
  and shows "Signing in…", then re-enables with a success message and the error
  class cleared). A reviewer with a working browser can still trigger the
  behavior manually per the "Observable behavior" bullet above.
- **4.2** No `package.json` / test runner exists in the repo yet, so `npm test`
  is absent (no-op). Per "Done when", the observable behavior is the acceptance
  gate for this frontend-only change.
- **4.3** `git status --porcelain` shows only `frontend/` and
  `openspec/changes/` — no file outside `## Files touched`.
