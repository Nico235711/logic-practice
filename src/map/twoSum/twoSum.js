function twoSum(array, target) {
  const seen = new Map();
  for (const [idx, number] of array.entries()) {
    const complement = target - number;
    if (seen.has(complement)) {
      return [seen.get(complement), idx];
    }
    seen.set(number, idx)
  }
  return [];
}

module.exports = { twoSum };
