## ADDED Requirements

### Requirement: Profile page displays the user's name and username

The system SHALL provide a standalone profile page that displays the current
user's name and username. The name and username SHALL be sourced from a single
hardcoded configuration constant in the frontend; the page SHALL NOT require a
backend, database, network request, or authentication to render these values.

#### Scenario: Name and username render on load

- **WHEN** a user opens the profile page in a browser
- **THEN** the page displays the configured name (e.g. "Atharva Maskar")
- **AND** the page displays the configured username (e.g. "@atharva")
- **AND** no backend request is required for the name or username to appear

#### Scenario: Username is shown in @-handle form

- **WHEN** the configured username is rendered
- **THEN** it is displayed prefixed with a single "@" and is not duplicated when
  the configured value already begins with "@"

#### Scenario: Values are driven only by the config constant

- **WHEN** the hardcoded name/username config constant is edited and the page is
  reloaded
- **THEN** the page reflects the new values
- **AND** no other source (backend, database, URL parameter, local storage)
  overrides them

### Requirement: Profile page is self-contained and non-colliding

The profile page SHALL be implemented as its own frontend files
(`frontend/profile.html`, `frontend/profile.js`) and SHALL NOT modify or depend
on the main todo app frontend files (`frontend/index.html`,
`frontend/script.js`, `frontend/style.css`).

#### Scenario: Profile page loads without the todo app

- **WHEN** the profile page is opened directly
- **THEN** it renders correctly on its own
- **AND** it does not require `index.html`, `script.js`, or `style.css` to be
  present or loaded

#### Scenario: Back link to the todo app

- **WHEN** the profile page is displayed
- **THEN** it shows a link back to the main todo app at `index.html`
- **AND** activating the link navigates to `index.html` without the profile page
  having modified that file

### Requirement: Profile page matches the app's visual language

The profile page SHALL use the app's established frontend stack and design
tokens: HTML5, Tailwind CSS via CDN, vanilla JavaScript, the Inter font, rounded
cards with soft shadows, and the violet→sky→cyan gradient background described in
the project design guidelines. The page SHALL be responsive on desktop, tablet,
and mobile widths.

#### Scenario: Consistent styling

- **WHEN** the profile page renders
- **THEN** it uses Tailwind utility classes (loaded via CDN), the Inter font, a
  centered rounded card with a soft shadow, and the gradient background

#### Scenario: Responsive layout

- **WHEN** the profile page is viewed at mobile, tablet, and desktop widths
- **THEN** the profile card remains centered and readable at each width without
  horizontal overflow
