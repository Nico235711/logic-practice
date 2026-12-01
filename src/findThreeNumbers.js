function findThreeNumbers(arr) {
  let product
  let subArray = []
  for (let firstIndex = 0; firstIndex < arr.length; firstIndex++) {
    for (let secondIndex = 1; secondIndex < arr.length; secondIndex++) {
      for (let thirdIndex = 2; thirdIndex < arr.length; thirdIndex++) {
        product = (arr[firstIndex] * arr[secondIndex] * arr[thirdIndex])
        if (product === 30) {
          subArray.push(arr[firstIndex], arr[secondIndex], arr[thirdIndex])
          return subArray
        }
      }
    }
  }
  return null
}

module.exports = { findThreeNumbers }