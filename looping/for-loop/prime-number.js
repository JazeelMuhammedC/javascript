var number = 1;

var isPrime = true;

for(let i=2;i<number;i++){
    if(number%i==0){
        isPrime=false;
        break
    }
}
console.log(isPrime?"Prime number":"not a Prime number");
