// Lesson: Organizing Code with Objects
// Run with: node 01-objects-as-organisers.js
//
// The problem. A game with two players, written as loose variables:

const playerOneName = "GT";
const playerOneMarker = "X";
const playerTwoName = "Sipho";
const playerTwoMarker = "O";

// Every function now needs to be told which four variables go together,
// and a third player means three more variables with new names.

// The fix. Each player is one object. The data that belongs together travels together.

const playerOne = { name: "GT", marker: "X" };
const playerTwo = { name: "Sipho", marker: "O" };

function announceWinner(player) {
  return `${player.name} wins with ${player.marker}`;
}

console.log(announceWinner(playerOne)); // GT wins with X
console.log(announceWinner(playerTwo)); // Sipho wins with O

// Objects can hold behaviour too. A function stored on an object is a method,
// and inside a method "this" is the object the method was called on.

const potjie = {
  ingredients: ["lamb", "onion"],
  lidOn: true,

  add(ingredient) {
    this.ingredients.push(ingredient);
    return this; // returning the object lets calls be chained
  },

  describe() {
    const lid = this.lidOn ? "lid on" : "lid off";
    return `${this.ingredients.join(", ")} (${lid})`;
  },
};

console.log(potjie.add("potato").add("carrot").describe()); // lamb, onion, potato, carrot (lid on)

// What a plain object literal cannot do well: make many of the same thing.
// Ten players means writing the shape out ten times. That is what
// constructors (file 02), factories (file 04) and classes (file 06) are for.
