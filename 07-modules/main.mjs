// Lesson: ES6 Modules
// Run with: node 07-modules/main.mjs
// The .mjs ending tells Node these files are ES modules. In a browser the
// same thing is said with <script type="module" src="main.js">.

// Named imports go in curly brackets and must match the exported names.
import { addVat, VAT_RATE, round as roundToCents } from "./maths.mjs"; // "as" renames on the way in

// A default import has no brackets and can be called anything.
import board from "./scoreboard.mjs";

// A namespace import collects every named export onto one object.
import * as maths from "./maths.mjs";

import { awardPoint } from "./referee.mjs";

console.log(VAT_RATE, addVat(100)); // 0.15 115
console.log(roundToCents(3.14159)); // 3.14
console.log(Object.keys(maths)); // [ 'VAT_RATE', 'addVat', 'round' ]
console.log(maths.PRECISION); // undefined. Never exported

// Two files, one scoreboard.
board.record("GT"); // recorded from here
awardPoint("GT"); // recorded from referee.mjs
console.log(board.get("GT")); // 2

// Each module has its own scope. This "scores" does not clash with the
// "scores" inside scoreboard.mjs.
const scores = "a different variable entirely";
console.log(scores.length); // 29

// Imports are read-only views of the original.
try {
  VAT_RATE = 0.2; // eslint-disable-line no-const-assign
} catch (error) {
  console.log(error.constructor.name); // TypeError
}
