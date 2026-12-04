"use strict";
// Lesson: Factory Functions and the Module Pattern (part 2)
// Run with: node 05-module-pattern.js

// ---------- 1. IIFE ----------
// An Immediately Invoked Function Expression: a function wrapped in brackets
// and called on the spot. It runs once and its insides stay private.

(function () {
  const secret = "only visible in here";
  console.log(secret.length); // 20
})();

// ---------- 2. The module pattern ----------
// A factory wrapped in an IIFE. It can only ever run once, so there is exactly
// one of the thing it makes. Good for something a program needs one of:
// a scoreboard, a game board, a display controller.

const scoreboard = (function () {
  const scores = {}; // private state

  const record = (player) => {
    scores[player] = (scores[player] ?? 0) + 1;
  };
  const get = (player) => scores[player] ?? 0;
  const leader = () => {
    const entries = Object.entries(scores);
    if (entries.length === 0) return null;
    return entries.reduce((best, entry) => (entry[1] > best[1] ? entry : best))[0];
  };
  const reset = () => {
    Object.keys(scores).forEach((player) => delete scores[player]);
  };

  return { record, get, leader, reset }; // the public interface
})();

scoreboard.record("GT");
scoreboard.record("Sipho");
scoreboard.record("GT");
console.log(scoreboard.get("GT"), scoreboard.get("Sipho"), scoreboard.get("nobody")); // 2 1 0
console.log(scoreboard.leader()); // GT
console.log(scoreboard.scores); // undefined. The object itself is hidden

scoreboard.reset();
console.log(scoreboard.leader()); // null

// ---------- 3. Why this matters ----------
// Encapsulation: bundling data with the functions that work on it, and hiding
// the rest. The rest of the program can only use what the module chooses to
// return, so it cannot break the module's insides by accident.
//
// Namespacing: everything hangs off one name ("scoreboard"), so a function
// called "get" here cannot clash with a "get" somewhere else.
//
// The Tic Tac Toe project is built from exactly these two tools:
// factories for things there are several of (players),
// modules for things there is one of (the board, the game, the display).
