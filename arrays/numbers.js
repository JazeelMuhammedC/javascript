var numbers = [2, 3, 4, 5, 6, 7, 7, 8, 3, 9, 9, 7];
// min number
var minNumber = numbers[0]//3

for (let n of numbers) {//2
    if (n < minNumber) {//2<3
        minNumber = n

    }
}
console.log(minNumber);
//max number

var maxNumber = numbers[0]

for (let n of numbers) {
    if (n > maxNumber) {
        maxNumber = n
    }
}
console.log(maxNumber);

// Sum Of Number

var sumNumber = 0

for (let n of numbers) {
    sumNumber += n
}
console.log(sumNumber);

//Sum Of Odd Number & Even Number

var oddSum = 0
var evenSum = 0

for (let n of numbers) {
    if (n % 2 !== 0) {
        oddSum += n

    }
    else {
        evenSum += n
    }
}
console.log(`Sum of Odd Number =>${oddSum}`);
console.log(`Sum of Even Number =>${evenSum}`);

// var numbers = [2, 3, 4, 5, 6, 7, 7, 8, 3, 9, 9, 7];

// Divisor Of 3

for (let n of numbers) {
    if (n % 3 == 0) {
        console.log(n);


    }
}

// Average Of Number 

var averageNumber = 0
var count = 0
var sum = 0
for (let n of numbers) {
    count++
}
for(let n of numbers){
    sum+=n
}
averageNumber = sum/ count
console.log(`Average Number =>${averageNumber}`);
