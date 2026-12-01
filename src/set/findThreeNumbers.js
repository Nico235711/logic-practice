function findThreeNumbers(arr) {
  let remaining;
  for (let firstIndex = 0; firstIndex < arr.length; firstIndex++) {
    for (let secondIndex = firstIndex + 1; secondIndex < arr.length; secondIndex++) {
      let subArray = new Set();
      if (!subArray.has(arr[firstIndex])) {
        subArray.add(arr[firstIndex])
        subArray.add(arr[secondIndex])
      }
      remaining = 30 / (arr[firstIndex] * arr[secondIndex])
      if (!subArray.has(remaining) && arr.includes(remaining)) {
        subArray.add(remaining);
        return [...subArray]
      }
    }
  }
  return null;
}

const result = findThreeNumbers([1,2,3,4,5,6])
console.log({result})

module.exports = { findThreeNumbers };
