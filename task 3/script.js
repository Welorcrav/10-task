// function reversedNumbers(arr) {
//   return arr.map((num) => {
//     const reversed = num.toString().split('').reverse().join('')
//     return parseInt(reversed);
//   })
// }

// const numbers = [123, 456, 789, 102]
// const result = reversedNumbers(numbers)

// console.log(result);


function reversedNumbers(arr) {
  return arr.map((num) => {
    const reversed = num.toString().split('').reverse().join('');
    return parseInt(reversed)
  })
}

const numbers = [123, 456, 789, 102];
const result = reversedNumbers(numbers)

console.log(result);
