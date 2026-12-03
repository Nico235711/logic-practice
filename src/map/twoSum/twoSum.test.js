const { twoSum } = require("./twoSum");

test('should return an array with index whose integer sum the target', () => {
  const array = [5,2,8,4]
  const target = 12
  expect(twoSum(array,target)).toEqual([2,3]);
});