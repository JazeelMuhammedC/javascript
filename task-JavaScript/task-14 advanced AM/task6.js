//6. Count how many numbers are less than the average value.

let numbers = [12, 5, 20, 8, 15, 30, 7, 25, 10, 18];
let sum=0;
for(let i=0;i<numbers.length;i++){
    sum+=numbers[i];
}
let average=sum/numbers.length;

let count=numbers.filter(num=>num<average)
console.log(count.length);