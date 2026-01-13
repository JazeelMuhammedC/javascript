//2. Write a program to find the largest and smallest element in an array.

var arr=[1,2,3,4,5,6,7,8]

var largest=0;
var smallest=arr[3]

for(let n of arr){
    let curr=n
    if(curr>largest){
        largest=curr
    }
}
for(let n of arr){
    let curr=n
    if(curr<smallest){
        smallest=curr
    }
}
console.log(`largest number is ${largest}`);
console.log(`largest number is ${smallest}`);
