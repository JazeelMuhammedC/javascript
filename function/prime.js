function isPrime(num) {
    let primeNumber = true
    for (let i = 2; i <= num; i++) {
        if (number % i == 0) {
            primeNumber = false
            break
        }
    }
    return primeNumber
}

console.log(isPrime(7));
