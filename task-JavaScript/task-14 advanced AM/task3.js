//3. Find the sum of numbers at even index positions.

let numbers = [12, 5, 20, 8, 15, 30, 7, 25, 10, 18];
var sum=0
for(let i=0;i<numbers.length;i++){
    if(i%2==0){
        sum+=numbers[i]
    }
}

console.log(sum);
