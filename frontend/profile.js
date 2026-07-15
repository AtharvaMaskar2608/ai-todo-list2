// Profile page logic.
//
// Display-only: the name and username shown on the profile page come ONLY from
// the PROFILE constant below. There is no backend, database, network request,
// local storage, or URL parsing involved. To change what the page shows, edit
// this constant and reload.

/** The single source of truth for the profile page. */
const PROFILE = {
  name: "Atharva Maskar",
  username: "@atharva",
};

/**
 * Normalize a username to exactly one leading "@".
 * Strips any leading "@" characters the config value may already have, then
 * prepends a single "@". Trims surrounding whitespace.
 * @param {string} username
 * @returns {string}
 */
function formatUsername(username) {
  const bare = String(username).trim().replace(/^@+/, "");
  return "@" + bare;
}

/**
 * Derive up to two uppercase initials from a name, for the avatar placeholder.
 * Purely a function of PROFILE.name — not a separate data source.
 * @param {string} name
 * @returns {string}
 */
function initialsFrom(name) {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] || "" : "";
  return (first + last).toUpperCase();
}

/** Render PROFILE into the page. */
function renderProfile() {
  const nameEl = document.getElementById("profile-name");
  const usernameEl = document.getElementById("profile-username");
  const avatarEl = document.getElementById("profile-avatar");

  if (nameEl) nameEl.textContent = PROFILE.name;
  if (usernameEl) usernameEl.textContent = formatUsername(PROFILE.username);
  if (avatarEl) avatarEl.textContent = initialsFrom(PROFILE.name);

  // Reflect identity in the document title too.
  document.title = `${PROFILE.name} · My Tasks`;
}

document.addEventListener("DOMContentLoaded", renderProfile);
