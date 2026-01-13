//9. Sort the array and find the second highest value.


let numbers = [12, 5, 20, 8, 15, 30, 7, 25, 10, 18];


var unique=[]

for(let n of numbers){
    if(!unique.includes(n)){
        unique.push(n)
    }
}
unique=unique.sort((n1,n2)=>n1-n2)

console.log(unique[unique.length-2]);
