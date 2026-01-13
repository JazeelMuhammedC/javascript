//10. Write a program to find the second largest number in an array.
var arr = [1,2,4,5,6,7,8,9];

var largest = 0;
var secondLargest =0;

for (let n of arr) {
    if (n > largest) {
        secondLargest = largest;
        largest = n;
    } 
    else if (n > secondLargest && n != largest) {
        secondLargest = n;
    }}

console.log(secondLargest);
