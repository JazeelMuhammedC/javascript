//recursion function call itself

function display_world(limit) {
    if (limit == 0) {
        return
    }
    console.log("hello world");

    display_world(limit - 1)

}
display_world(5)

//display Hi

function display_Hi(limit) {
    if (limit == 0) {
        return
    }
    console.log("hi");

    display_Hi(limit - 1)

}
display_Hi(10)

//Display Factorial 

function Factorial(number) {
    if (number == 0) {
        return 1
    }
    return number * Factorial(number - 1)
}
console.log(Factorial(2));

// Display_digit (123)

function display_Number(num) {
    if (num == 0) {
        return
    }
    console.log(num % 10);
    display_Number(Math.floor(num / 10))
}
display_Number(123)

//Display sumOfDigit(234)

function sumOfDigit(num) {

    if (num == 0) {
        return 0
    }
    return num % 10 + sumOfDigit(Math.floor(num / 10))
}
console.log(sumOfDigit(234));

//Display SumOfNumber(5)=1+2+3+4+5=15

function SumOfNumber(num) {
    if (num == 0){
        return 0
    }
    return num+SumOfNumber(num-1);

}

console.log(SumOfNumber(5));
