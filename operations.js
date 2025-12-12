// operations.js

export const isValidNumber = (value) =>
    typeof value === "number" && !isNaN(value);
  
  export const add = (a, b) =>
    isValidNumber(a) && isValidNumber(b) ? a + b : "invalid number";
  
  export const substract = (a, b) =>
    isValidNumber(a) && isValidNumber(b) ? a - b : "invalid number";
  
  export const multiply = (a, b) =>
    isValidNumber(a) && isValidNumber(b) ? a * b : "invalid number";
  
  export const divide = (a, b) => {
    if (!isValidNumber(a) || !isValidNumber(b)) return "invalid input";
    if (b === 0) return "Error: Division by zero";
    return a / b;
  };
  
  export const power = (base, exponent) => {
    if (!isValidNumber(base) || !isValidNumber(exponent)) return "invalid number";
    return Math.pow(base, exponent);
  };
  