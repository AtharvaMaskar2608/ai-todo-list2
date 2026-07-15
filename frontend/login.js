// Login page behavior — client-side validation + a STUBBED submit.
// NOTE: This performs NO authentication and makes NO network request.
// Wiring to a real /auth endpoint is a later change (see the proposal).

"use strict";

/**
 * Handle the login form submission.
 * Validates that both fields are filled, then runs a stubbed submit that
 * shows a pending state followed by an inline success message.
 * @param {SubmitEvent} event
 */
function handleLogin(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const button = document.getElementById("login-btn");
  const messageEl = document.getElementById("message");

  const username = (form.username.value || "").trim();
  const password = (form.password.value || "").trim();

  // Required-field validation — button stays enabled so the user can retry.
  if (!username) {
    showMessage(messageEl, "Username is required.", "error");
    form.username.focus();
    return;
  }
  if (!password) {
    showMessage(messageEl, "Password is required.", "error");
    form.password.focus();
    return;
  }

  // Valid input: enter the pending state and run the stubbed submit.
  showMessage(messageEl, "", null);
  const originalLabel = button.textContent;
  button.disabled = true;
  button.textContent = "Signing in…";

  // Stubbed "request": resolve on the next microtask so tests don't wait on
  // a timer. No fetch/XHR is issued.
  Promise.resolve().then(() => {
    button.disabled = false;
    button.textContent = originalLabel;
    showMessage(
      messageEl,
      `Welcome, ${username}! (demo — no account was checked)`,
      "success"
    );
    // Wire the demo flow to the app home. Brief pause so the success
    // message is visible before navigating. (Real auth is a later change.)
    setTimeout(() => {
      window.location.href = "index.html";
    }, 900);
  });
}

/**
 * Set the inline message text and style variant.
 * @param {HTMLElement} el
 * @param {string} text
 * @param {"error"|"success"|null} variant
 */
function showMessage(el, text, variant) {
  el.textContent = text;
  el.classList.remove("error", "success");
  if (variant) {
    el.classList.add(variant);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", handleLogin);
  }
});
