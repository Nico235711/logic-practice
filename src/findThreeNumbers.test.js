const { findThreeNumbers } = require("./findThreeNumbers");

test('should return an array with integers whose product is 30', () => {
  expect(findThreeNumbers([1, 2, 3, 5, 6])).toEqual([1,5,6]);
  expect(findThreeNumbers([-2, -3, 5, 1])).toEqual([-2,-3,5]);
});

test('should return an null if the function is provided with an empty array', () => {
  expect(findThreeNumbers([])).toEqual(null);
});