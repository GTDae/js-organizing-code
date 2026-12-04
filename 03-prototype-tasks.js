"use strict";
// Lesson: Object Constructors, assignment.
// The four tasks at the end of javascript.info's "Prototypal inheritance" article.
// Run with: node 03-prototype-tasks.js
// The article uses __proto__. The lesson notes that is not recommended,
// so these use Object.create and Object.setPrototypeOf, which do the same job.

// ---------- Task 1: Working with prototype ----------
// Predict the three values.
{
  const animal = { jumps: null };
  const rabbit = Object.create(animal);
  rabbit.jumps = true;

  console.log(rabbit.jumps); // true. Found on rabbit itself

  delete rabbit.jumps;
  console.log(rabbit.jumps); // null. rabbit's own copy is gone, so it is read from animal

  delete animal.jumps;
  console.log(rabbit.jumps); // undefined. Nowhere in the chain any more
}

// ---------- Task 2: Searching algorithm ----------
// Make lookups follow the path pockets -> bed -> table -> head.
{
  const head = { glasses: 1 };
  const table = { pen: 3 };
  const bed = { sheet: 1, pillow: 2 };
  const pockets = { money: 2000 };

  Object.setPrototypeOf(table, head);
  Object.setPrototypeOf(bed, table);
  Object.setPrototypeOf(pockets, bed);

  console.log(pockets.pen); // 3. Found on table, two links up
  console.log(bed.glasses); // 1. Found on head
  // Is pockets.glasses slower than head.glasses? In modern engines, no.
  // They remember where a property was found.
}

// ---------- Task 3: Where does it write? ----------
// rabbit inherits eat() from animal. Which object gets the "full" property?
{
  const animal = {
    eat() {
      this.full = true;
    },
  };
  const rabbit = Object.create(animal);

  rabbit.eat();

  console.log(Object.hasOwn(rabbit, "full")); // true.  Written on rabbit
  console.log(Object.hasOwn(animal, "full")); // false. animal is untouched
  // The method is FOUND on the prototype, but "this" is the object before the dot.
  // Reading goes up the chain. Writing always lands on the object itself.
}

// ---------- Task 4: Why are both hamsters full? ----------
// The bug: stomach is one array on the prototype, and push changes it in place,
// so both hamsters share one stomach.
{
  const hamster = {
    stomach: [],
    eat(food) {
      this.stomach.push(food);
    },
  };
  const speedy = Object.create(hamster);
  const lazy = Object.create(hamster);

  speedy.eat("apple");
  console.log(lazy.stomach); // [ 'apple' ]. The bug: lazy never ate
}
// The fix: give each hamster its own stomach.
{
  const hamster = {
    eat(food) {
      this.stomach.push(food);
    },
  };
  const speedy = Object.create(hamster, { stomach: { value: [], writable: true } });
  const lazy = Object.create(hamster, { stomach: { value: [], writable: true } });

  speedy.eat("apple");
  console.log(speedy.stomach); // [ 'apple' ]
  console.log(lazy.stomach); // []
}
// Why task 3 was safe and task 4 was not: "this.full = true" is an assignment,
// which writes to the object itself. "this.stomach.push()" is a read of
// this.stomach (found on the prototype) followed by a change to what was found.
