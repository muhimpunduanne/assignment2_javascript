// calculator.js

import { add, substract, multiply, divide, power } from "./operationsES6.js";

const results = {
  sum: add(10, 5),
  diff: substract(1, 5),
  product: multiply(10, 5),
  quotient: divide(10, 5),
  power: power(10, 2),
};

for (const key in results) {
  console.log(`${key} = ${results[key]}`);
}
