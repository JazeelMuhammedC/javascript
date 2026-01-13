//Given an array, shift all zero values to the end without changing the order of other elements.

var arr=[2,3,0,4,0,5,6,7,0]
var new_arr=[]
for(let n of arr){
    if(n!=0){
        new_arr.push(n)
    }
}
for(let n of arr){
    if(n==0){
        new_arr.push(n)
    }
}
console.log(new_arr);
