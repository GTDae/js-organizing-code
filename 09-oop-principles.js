"use strict";
// Lesson: OOP Principles
// Run with: node 09-oop-principles.js

// ---------- 1. Single responsibility ----------
// "A class or module should have one reason to change."
//
// Before. This function decides who won AND writes to the page. A change to
// the rules and a change to the page design both mean editing it, and it
// cannot be tested without a browser.
//
//   function isGameOver() {
//     if (playerHasThreeInARow()) {
//       document.querySelector("#result").textContent = "You win!";
//       return true;
//     }
//     return false;
//   }
//
// After. One function answers the question. Something else acts on the answer.

function findWinner(squares) {
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c]);
  return line ? squares[line[0]] : null;
}

function describeResult(winner) {
  return winner ? `${winner} wins!` : "No winner yet";
}

const squares = ["X", "X", "X", null, "O", "O", null, null, null];
console.log(describeResult(findWinner(squares))); // X wins!
// findWinner needs no page, so it runs right here in Node. That is the payoff.

// ---------- 2. Loose coupling ----------
// Tightly coupled: the order knows exactly which class sends its receipt.
// Swapping email for SMS means editing Order.

class EmailSender {
  send(message) {
    return `EMAIL: ${message}`;
  }
}

class TightOrder {
  constructor() {
    this.sender = new EmailSender(); // built in. Cannot be changed from outside
  }
  confirm() {
    return this.sender.send("Order confirmed");
  }
}
console.log(new TightOrder().confirm()); // EMAIL: Order confirmed

// Loosely coupled: the order is handed anything that has a send() method.
// It neither knows nor cares what is behind it. This is "dependency injection".

class Order {
  constructor(sender) {
    this.sender = sender;
  }
  confirm() {
    return this.sender.send("Order confirmed");
  }
}

const smsSender = { send: (message) => `SMS: ${message}` };
const sent = [];
const fakeSender = { send: (message) => sent.push(message) }; // a stand-in for tests

console.log(new Order(new EmailSender()).confirm()); // EMAIL: Order confirmed
console.log(new Order(smsSender).confirm()); // SMS: Order confirmed
new Order(fakeSender).confirm();
console.log(sent); // [ 'Order confirmed' ]. Tested without sending anything

// ---------- 3. Composition over inheritance ----------
// Inheritance says what a thing IS. It works until something needs to be two
// things at once. A braai is a fire and also a cooker. A gas hob is a cooker
// and not a fire. A class can only extend one parent.
//
// Composition says what a thing CAN DO, and builds objects from small abilities.

const canBurn = (state) => ({
  addWood: () => {
    state.heat += 2;
    return state.heat;
  },
});

const canCook = (state) => ({
  cook: (food) => (state.heat >= 3 ? `${food} is sizzling on the ${state.name}` : `${state.name} is too cold for ${food}`),
});

const canBePacked = (state) => ({
  pack: () => `${state.name} folded away`,
});

function createBraai(name) {
  const state = { name, heat: 0 };
  return { ...canBurn(state), ...canCook(state) };
}

function createSkottel(name) {
  const state = { name, heat: 5 }; // gas: hot straight away, nothing to burn
  return { ...canCook(state), ...canBePacked(state) };
}

const braai = createBraai("braai");
console.log(braai.cook("boerewors")); // braai is too cold for boerewors
braai.addWood();
braai.addWood();
console.log(braai.cook("boerewors")); // boerewors is sizzling on the braai

const skottel = createSkottel("skottel");
console.log(skottel.cook("eggs"), "|", skottel.pack()); // eggs is sizzling on the skottel | skottel folded away
console.log(typeof skottel.addWood); // undefined. It never got that ability

// The other four SOLID letters, one line each, for when they come up:
//   O  Open/closed: add behaviour by adding code, not by editing working code.
//   L  Liskov substitution: a child class must work anywhere its parent does.
//   I  Interface segregation: do not force a thing to carry methods it has no use for.
//   D  Dependency inversion: depend on a shape ("has send()"), not on one specific class. Section 2 above.
