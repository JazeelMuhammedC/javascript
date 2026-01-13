// Write a program to reverse an array without using built-in reverse methods.

var arr=[1,2,3,4,5,6]

var rev_arr=[]

for(let i =0;i<arr.length;i++){
    rev_arr.unshift(arr[i])
}
console.log(rev_arr);
