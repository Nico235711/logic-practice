function twoSum(array, target) {
  const seen = new Set();
  for (const [idx, number] of array.entries()) {
    const complement = target - number;
    const complementIndex = array.indexOf(complement)
    if (seen.has(complementIndex)) {
      return [complementIndex, idx];
    }
    seen.add(idx);
  }
  return [];
}

module.exports = { twoSum };
