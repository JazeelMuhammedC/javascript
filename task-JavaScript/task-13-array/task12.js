//12. Write a program to rotate an array to the right by 1 position.

var arr=[1,2,3,4,5,6,0]

var new_arr=[]
new_arr.push(arr[arr.length-1])
for(let i=0;i<arr.length-1;i++){
    new_arr.push(arr[i])
}
console.log(new_arr);