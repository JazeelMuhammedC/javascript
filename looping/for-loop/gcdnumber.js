var num1 = 8

var num2 = 16

var gcd = 1

var minNumber = num1 < num2 ? num1 : num2
for (let i = 1; i <=minNumber; i++) {
    if (num1 % 1 == 0 && num2 % i == 0) {
        console.log(i);
        
        gcd =i
    }
}
console.log(gcd);
