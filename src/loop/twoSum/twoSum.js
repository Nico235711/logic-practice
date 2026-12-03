function twoSum(array, target) {
  const subArrayIdx = []
  for (let index = 0; index < array.length; index++) {
    for (let idx = index + 1; idx < array.length; idx++) {
      if (array[index] + array[idx] === target) {
        subArrayIdx.push(index, idx)
        return subArrayIdx
      }
    }
  }
}

module.exports = { twoSum }