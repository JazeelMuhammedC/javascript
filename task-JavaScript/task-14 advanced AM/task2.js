// Create a new array containing numbers greater than the median value of the array

let numbers = [12, 5, 20, 8, 15, 30,7];

numbers.sort((a,b)=>a-b);
let len = numbers.length;//length of the array-7

if (len % 2 === 0) {
    //           left middle index         right middle index
    //               3                        4
    median =     (numbers[len/2 - 1]   +     numbers[len/2])     /   2;
}
else {
    median = numbers[Math.floor(len/2)];
}
var greaterThanMedian = [];

for (let n of numbers) {    
    if (n > median) {
        greaterThanMedian.push(n);
    }   
}
console.log(greaterThanMedian);