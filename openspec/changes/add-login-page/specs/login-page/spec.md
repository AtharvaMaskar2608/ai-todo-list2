## ADDED Requirements

### Requirement: Login page structure

The system SHALL provide a standalone login page at `frontend/login.html`
containing a single login form with a username input, a password input, a
submit button labeled "Log in", and an inline message area for feedback.

#### Scenario: Page renders the login form

- **WHEN** a user opens `frontend/login.html` in a browser
- **THEN** a centered login card is displayed with a labeled username field, a
  labeled password field (masked input), a "Log in" button, and an empty
  message area

#### Scenario: Password input is masked

- **WHEN** the user types into the password field
- **THEN** the characters are rendered as a masked input (`type="password"`)

### Requirement: Required-field validation

The login form SHALL require both username and password before it will attempt
to submit, and SHALL report missing fields to the user without making any
network request.

#### Scenario: Submit with empty username

- **WHEN** the user submits the form with an empty (or whitespace-only) username
- **THEN** the submit is prevented, an inline error message indicating the
  username is required is shown in the message area, and the login button
  remains enabled

#### Scenario: Submit with empty password

- **WHEN** the user submits the form with a non-empty username but an empty
  password
- **THEN** the submit is prevented, an inline error message indicating the
  password is required is shown, and the login button remains enabled

#### Scenario: Submit with both fields present

- **WHEN** the user submits the form with a non-empty username and a non-empty
  password
- **THEN** validation passes and the stubbed submit flow runs

### Requirement: Submit state and feedback

While a submit is in progress the form SHALL disable the login button and show a
pending state, then SHALL report the (stubbed) outcome in the message area and
re-enable the button.

#### Scenario: Button disabled during submit

- **WHEN** a valid submit begins
- **THEN** the login button is disabled and shows a pending label (e.g.
  "Signing in…") so the form cannot be submitted twice

#### Scenario: Stubbed success feedback

- **WHEN** the stubbed submit completes
- **THEN** a success message is shown in the message area and the login button
  is re-enabled

#### Scenario: No backend call is made

- **WHEN** the user submits valid credentials
- **THEN** the page performs no network request to any authentication endpoint
  (the handler is a client-side stub in this change)

### Requirement: Visual design alignment

The login page SHALL follow the project's existing design language: the Inter
font, a gradient background, rounded corners, and soft shadows on the login
card, and SHALL be responsive so the card remains usable on mobile widths.

#### Scenario: Design language applied

- **WHEN** the page renders
- **THEN** it uses the Inter font, a gradient background, a rounded card with a
  soft shadow, and remains centered and readable at both desktop and mobile
  viewport widths
