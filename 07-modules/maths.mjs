// Named exports. A file can have as many as it likes.
// Anything not exported stays private to this file, with no IIFE needed.

const PRECISION = 2; // not exported: invisible to other files

export const VAT_RATE = 0.15;

export function addVat(amount) {
  return round(amount * (1 + VAT_RATE));
}

function round(value) {
  return Number(value.toFixed(PRECISION));
}

export { round };
