/**
 * Adds two numbers and returns the result.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function addTwoNumbers(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return a + b;
}

module.exports = addTwoNumbers;
