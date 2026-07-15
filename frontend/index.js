// Home page logic.
//
// Display-only: picks one random motivational quote to show under the hero on
// each page load (spec §9). No backend, network request, or storage involved.

"use strict";

/** Motivational quotes shown at random on load (from docs/project_context.md §9). */
const QUOTES = [
  "🚀 One task at a time.",
  "🌟 Small progress is still progress.",
  "💪 Focus on what matters.",
  "🔥 Make today count.",
  "🎯 Done is better than perfect.",
  "✨ Progress beats perfection.",
];

/** Pick one quote at random and render it into the hero. */
function renderQuote() {
  const el = document.getElementById("quote");
  if (!el) return;
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  el.textContent = quote;
}

document.addEventListener("DOMContentLoaded", renderQuote);
