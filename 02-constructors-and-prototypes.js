"use strict";
// Lesson: Object Constructors
// Run with: node 02-constructors-and-prototypes.js

// ---------- 1. A constructor ----------
// An ordinary function, named with a capital letter, called with "new".
// "new" does four things: makes an empty object, links it to Player.prototype,
// runs the function with "this" set to that object, and returns it.

function Player(name, marker) {
  if (!new.target) {
    throw Error("Player is a constructor. Call it with 'new'.");
  }
  this.name = name;
  this.marker = marker;
}

const gt = new Player("GT", "X");
const sipho = new Player("Sipho", "O");
console.log(gt.name, sipho.marker); // GT O

try {
  Player("oops", "?");
} catch (error) {
  console.log(error.message); // Player is a constructor. Call it with 'new'.
}

// ---------- 2. The prototype ----------
// Every object has a hidden link to another object, its prototype.
// When a property is not found on the object itself, JavaScript looks there next.

Player.prototype.sayHello = function () {
  return `Hello, I am ${this.name}`;
};

console.log(gt.sayHello()); // Hello, I am GT
console.log(Object.getPrototypeOf(gt) === Player.prototype); // true
console.log(Object.hasOwn(gt, "sayHello")); // false. It is not on gt, it is found up the chain
console.log(gt.sayHello === sipho.sayHello); // true. One function shared by every player

// Why bother: a method written inside the constructor (this.sayHello = function...)
// would be created again for every single object. On the prototype there is one copy.

// ---------- 3. The chain keeps going ----------
// gt -> Player.prototype -> Object.prototype -> null

console.log(Object.getPrototypeOf(Player.prototype) === Object.prototype); // true
console.log(Object.getPrototypeOf(Object.prototype)); // null. The end of the chain
console.log(typeof gt.hasOwnProperty); // function. Found two links up, on Object.prototype

// ---------- 4. Inheritance between constructors ----------
// Make Player's prototype link to Person's prototype.
// Object.setPrototypeOf is the recommended way. Never assign one prototype
// to another directly (Player.prototype = Person.prototype), because then they
// are the same object and a change to one changes both.

function Person(name) {
  this.name = name;
}

Person.prototype.introduce = function () {
  return `My name is ${this.name}`;
};

function Chef(name, dish) {
  Person.call(this, name); // run Person's set-up on this new object
  this.dish = dish;
}

Object.setPrototypeOf(Chef.prototype, Person.prototype);

Chef.prototype.cook = function () {
  return `${this.name} is making ${this.dish}`;
};

const ouma = new Chef("Ouma Bettie", "bobotie");
console.log(ouma.introduce()); // My name is Ouma Bettie   (from Person.prototype)
console.log(ouma.cook()); // Ouma Bettie is making bobotie (from Chef.prototype)
console.log(ouma instanceof Chef, ouma instanceof Person); // true true

// ---------- 5. "this" depends on how a function is called ----------

// This file starts with "use strict". Without that line a plain function call
// gets the global object as "this", and the mistake below would not throw.
// It would quietly return "undefined is making undefined", which is worse.
const lostMethod = ouma.cook; // copied out of the object
try {
  lostMethod(); // called as a plain function: "this" is undefined in strict mode
} catch (error) {
  console.log("this was lost:", error.constructor.name); // this was lost: TypeError
}

const boundMethod = ouma.cook.bind(ouma); // bind fixes "this" for good
console.log(boundMethod()); // Ouma Bettie is making bobotie

// call and apply run a function once with a chosen "this".
console.log(ouma.cook.call({ name: "Pa", dish: "potjie" })); // Pa is making potjie

// An arrow function has no "this" of its own. It uses the one from where it was written.
const timer = {
  seconds: 3,
  describe() {
    return [1, 2, 3].map((n) => n * this.seconds); // "this" is still timer
  },
};
console.log(timer.describe()); // [ 3, 6, 9 ]
