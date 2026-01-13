//7. Create a new array by adding the index value to each element.

let numbers = [12, 5, 20, 8, 15, 30, 7, 25, 10, 18];

let newArray=[]

for(let i=0;i<numbers.length;i++){
    newArray.push(numbers[i]+1)
}
console.log(newArray);
