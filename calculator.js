const { add, substract, multiply, divide, power } = require("./operations");

const results = {
  sum: add(10, 5),
  diff: substract(10, 5),
  product: multiply(10, 5),
  quotient: divide(10, 5),
  power: power(10, 5),
};

for (const key in results) {
  console.log(`${key} = ${results[key]}`);
}
