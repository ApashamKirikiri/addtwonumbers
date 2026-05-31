const addTwoNumbers = require("./index");

describe("addTwoNumbers", () => {
  test("adds two positive numbers", () => {
    expect(addTwoNumbers(2, 3)).toBe(5);
  });

  test("adds two negative numbers", () => {
    expect(addTwoNumbers(-2, -3)).toBe(-5);
  });

  test("adds a positive and a negative number", () => {
    expect(addTwoNumbers(5, -3)).toBe(2);
  });

  test("adds zero to a number", () => {
    expect(addTwoNumbers(0, 5)).toBe(5);
    expect(addTwoNumbers(5, 0)).toBe(5);
  });

  test("adds two zeros", () => {
    expect(addTwoNumbers(0, 0)).toBe(0);
  });

  test("adds decimal numbers", () => {
    expect(addTwoNumbers(1.5, 2.3)).toBeCloseTo(3.8);
  });

  test("adds very large numbers", () => {
    expect(addTwoNumbers(1e15, 1e15)).toBe(2e15);
  });

  test("throws TypeError when first argument is not a number", () => {
    expect(() => addTwoNumbers("2", 3)).toThrow(TypeError);
  });

  test("throws TypeError when second argument is not a number", () => {
    expect(() => addTwoNumbers(2, "3")).toThrow(TypeError);
  });

  test("throws TypeError when both arguments are not numbers", () => {
    expect(() => addTwoNumbers("a", "b")).toThrow(TypeError);
  });

  test("throws TypeError for null arguments", () => {
    expect(() => addTwoNumbers(null, 1)).toThrow(TypeError);
  });

  test("throws TypeError for undefined arguments", () => {
    expect(() => addTwoNumbers(undefined, 1)).toThrow(TypeError);
  });
});
