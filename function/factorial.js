function factorial(num) {
    fact = 1

    for (let i=1;i<=num;i++){
        fact*=i
    }
    return fact
}

console.log(factorial(5));
console.log(factorial(6));
console.log(factorial(7));
console.log(factorial(8));
console.log(factorial(9));
