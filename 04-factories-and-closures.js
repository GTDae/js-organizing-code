"use strict";
// Lesson: Factory Functions and the Module Pattern (part 1)
// Run with: node 04-factories-and-closures.js

// ---------- 1. Scope ----------
// A variable is visible inside the block or function it was declared in,
// and inside anything nested in there. Never from outside.

const outside = "global";
function scopeDemo() {
  const inside = "local";
  return `${outside} + ${inside}`; // an inner scope can see outwards
}
console.log(scopeDemo()); // global + local
console.log(typeof inside); // undefined. The outer scope cannot see inwards

// ---------- 2. Closure ----------
// A function remembers the variables that were around it when it was created,
// even after the outer function has finished running.

function makeAdder(first) {
  return function (second) {
    return first + second; // "first" is still alive in here
  };
}

const addFive = makeAdder(5);
const addTen = makeAdder(10);
console.log(addFive(2), addTen(2)); // 7 12. Each remembers its own "first"

// ---------- 3. A factory function ----------
// A plain function that builds and returns an object. No "new", no "this",
// no prototype. Closures do the work.

function createPlayer(name) {
  let score = 0; // private. Nothing outside this function can reach it

  const getScore = () => score;
  const win = () => {
    score += 1;
  };

  return { name, getScore, win }; // only what is returned is public
}

const gt = createPlayer("GT");
gt.win();
gt.win();
console.log(gt.name, gt.getScore()); // GT 2
console.log(gt.score); // undefined. There is no way in except through the methods

// With a constructor the score would be this.score, and anyone could write
// gt.score = 9000. With a factory the only way to change it is win().

// ---------- 4. Shorthand that makes factories pleasant ----------

const name = "Sipho";
const marker = "O";
console.log({ name, marker }); // { name: 'Sipho', marker: 'O' }. Same as { name: name, marker: marker }

const { getScore, win } = createPlayer("Thandi"); // destructuring: pull properties into variables
win();
console.log(getScore()); // 1

// ---------- 5. Inheritance with factories ----------
// Call one factory inside another and extend what it returns.

function createCaptain(name, team) {
  const player = createPlayer(name);
  const callToss = () => `${name} calls the toss for ${team}`;
  return { ...player, team, callToss }; // spread copies player's properties in
}

const captain = createCaptain("Siya", "Springboks");
captain.win();
console.log(captain.callToss(), captain.getScore()); // Siya calls the toss for Springboks 1
