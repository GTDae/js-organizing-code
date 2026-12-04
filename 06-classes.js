"use strict";
// Lesson: Classes
// Run with: node 06-classes.js

// ---------- 1. The same thing, written two ways ----------

function OldPlayer(name) {
  this.name = name;
}
OldPlayer.prototype.greet = function () {
  return `Hi, ${this.name}`;
};

class Player {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hi, ${this.name}`;
  }
}

console.log(new OldPlayer("GT").greet(), "|", new Player("GT").greet()); // Hi, GT | Hi, GT
console.log(typeof Player); // function. A class is a constructor function underneath
console.log(Object.hasOwn(Player.prototype, "greet")); // true. Methods land on the prototype

try {
  Player("no new"); // classes refuse this by themselves
} catch (error) {
  console.log(error.constructor.name); // TypeError
}

// ---------- 2. Getters and setters ----------
// They look like properties from outside and run a function inside.

class Temperature {
  #celsius = 0; // a private field: the # makes it unreachable from outside the class

  get celsius() {
    return this.#celsius;
  }

  set celsius(value) {
    if (typeof value !== "number" || Number.isNaN(value)) {
      throw new TypeError("Temperature must be a number");
    }
    this.#celsius = value;
  }

  // A getter with no setter is a read-only, calculated value.
  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }
}

const braaiDay = new Temperature();
braaiDay.celsius = 30; // runs the setter. No brackets
console.log(braaiDay.celsius, braaiDay.fahrenheit); // 30 86
console.log(Object.keys(braaiDay)); // []. The private field does not show up

try {
  braaiDay.celsius = "hot";
} catch (error) {
  console.log(error.message); // Temperature must be a number
}

// ---------- 3. Static: belongs to the class, not to each object ----------

class Recipe {
  static count = 0;

  constructor(name) {
    this.name = name;
    Recipe.count += 1;
  }

  static compareByName(a, b) {
    return a.name.localeCompare(b.name);
  }
}

const recipes = [new Recipe("Malva pudding"), new Recipe("Bobotie"), new Recipe("Chakalaka")];
console.log(Recipe.count); // 3
console.log(recipes.sort(Recipe.compareByName).map((recipe) => recipe.name)); // [ 'Bobotie', 'Chakalaka', 'Malva pudding' ]
console.log(recipes[0].count); // undefined. Not on the instances

// ---------- 4. extends and super ----------

class Person {
  constructor(name) {
    this.name = name;
  }
  introduce() {
    return `My name is ${this.name}`;
  }
}

class Chef extends Person {
  constructor(name, dish) {
    super(name); // must run before "this" can be used. It calls Person's constructor
    this.dish = dish;
  }
  introduce() {
    return `${super.introduce()} and I make ${this.dish}`; // super.method() calls the parent's version
  }
}

const ouma = new Chef("Ouma Bettie", "bobotie");
console.log(ouma.introduce()); // My name is Ouma Bettie and I make bobotie
console.log(ouma instanceof Person); // true
console.log(Object.getPrototypeOf(Chef.prototype) === Person.prototype); // true. extends wires up the same chain as file 02

// ---------- 5. Private methods ----------

class Safe {
  #code;
  constructor(code) {
    this.#code = code;
  }
  #matches(guess) {
    return guess === this.#code;
  }
  open(guess) {
    return this.#matches(guess) ? "open" : "locked";
  }
}

const safe = new Safe("1234");
console.log(safe.open("0000"), safe.open("1234")); // locked open
console.log(safe.code); // undefined
