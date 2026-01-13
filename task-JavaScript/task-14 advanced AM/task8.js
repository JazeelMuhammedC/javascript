//8. Find the total sum after removing numbers less than 10.


let numbers = [12, 5, 20, 8, 15, 30, 7, 25, 10, 18];

numbers=numbers.filter(num=>num>=10)
let sum=0

for(let n of numbers){
    sum+=n
}
console.log(sum);
