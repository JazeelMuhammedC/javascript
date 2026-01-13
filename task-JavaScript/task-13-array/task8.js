// Write a program to remove duplicate elements from an array.

var arr=[1,2,3,2,4,5,1,3,6,4,7]

var unique=[]

for(let n of arr){
    if(!unique.includes(n)){
        unique.push(n)
    }
}
console.log(unique);
