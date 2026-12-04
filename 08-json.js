"use strict";
// Lesson: JSON
// Run with: node 08-json.js
//
// JSON (JavaScript Object Notation) is text. It looks like a JavaScript object,
// but it is a string, which is why it can be saved to a file, kept in
// localStorage or sent over the internet.

// ---------- 1. Object to text and back ----------

const recipe = {
  name: "Malva pudding",
  serves: 8,
  vegetarian: true,
  ingredients: ["apricot jam", "flour", "cream"],
  notes: null,
};

const text = JSON.stringify(recipe);
console.log(typeof text); // string
console.log(text); // {"name":"Malva pudding","serves":8,"vegetarian":true,"ingredients":["apricot jam","flour","cream"],"notes":null}

const copy = JSON.parse(text);
console.log(copy.ingredients[1], copy === recipe); // flour false. A new, separate object

// A third argument to stringify indents the output for people to read.
console.log(JSON.stringify({ a: 1, b: [2, 3] }, null, 2).split("\n").length); // 7 lines

// ---------- 2. What JSON cannot carry ----------
// Only strings, numbers, booleans, null, arrays and plain objects survive.

const lossy = {
  when: new Date(Date.UTC(2026, 11, 4)),
  greet() {
    return "hi";
  },
  missing: undefined,
};

const roundTrip = JSON.parse(JSON.stringify(lossy));
console.log(Object.keys(roundTrip)); // [ 'when' ]. The function and the undefined are dropped silently
console.log(typeof roundTrip.when, roundTrip.when); // string 2026-12-04T00:00:00.000Z. A Date comes back as text

// ---------- 3. Methods do not survive either ----------
// This is the trap the Todo List project warns about.

class Todo {
  constructor(title, done = false) {
    this.title = title;
    this.done = done;
  }
  toggle() {
    this.done = !this.done;
  }
}

const saved = JSON.stringify(new Todo("Buy wood"));
const plain = JSON.parse(saved);
console.log(plain instanceof Todo, typeof plain.toggle); // false undefined. It is a bare object now

const revived = new Todo(plain.title, plain.done); // the fix: build a real one from the data
revived.toggle();
console.log(revived instanceof Todo, revived.done); // true true

// ---------- 4. Bad JSON throws ----------
// The rules are stricter than JavaScript: double quotes only, quoted keys, no trailing commas.

const attempts = ['{"ok": true}', "{'single': 1}", "{unquoted: 1}", '{"trailing": 1,}', ""];
for (const attempt of attempts) {
  try {
    JSON.parse(attempt);
    console.log("valid  ", attempt);
  } catch (error) {
    console.log("invalid", attempt || "(empty string)");
  }
}
// valid   {"ok": true}
// invalid {'single': 1}
// invalid {unquoted: 1}
// invalid {"trailing": 1,}
// invalid (empty string)

// So anything read from storage or the network gets parsed inside try/catch.
function safeParse(textToParse, fallback) {
  try {
    return JSON.parse(textToParse) ?? fallback;
  } catch {
    return fallback;
  }
}
console.log(safeParse("not json", []), safeParse(null, []), safeParse("[1,2]", [])); // [] [] [ 1, 2 ]
