// Given the array [1, 3, 5, 3, 7, 3], check whether the number 3 appears more than once.
var arr=[1,3,5,3,7,3]
var count=0;
for(var i=0;i<arr.length;i++){
    if(arr[i]===3){ 
        count++;
    }
}console.log(count>1?"Yes":"No");   
