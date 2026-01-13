//10. Create a new array that contains only unique values from the array.

let numbers = [12, 5, 20, 8, 15, 15, 10, 18, 5,20];
var unique=[]

for(let n of numbers){
    if(!unique.includes(n)){
        unique.push(n)
    }
}
console.log(unique);