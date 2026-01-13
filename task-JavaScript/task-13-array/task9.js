//Given an array of numbers, check whether the array is sorted in ascending order.
var numbers=[1,2,3,2,4,5,6,7,8]

for(let i=0;i<numbers.length;i++){
    if(numbers[i]<numbers[i-1]){
        console.log("not aesending order");
        break
        
    }
    else{
        console.log("aescending order");
        
    }
}
