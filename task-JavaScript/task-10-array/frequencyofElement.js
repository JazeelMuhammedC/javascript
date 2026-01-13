var arr1    =[1,2,2,3,4,4,4,5,6,7,7,8,9];
var frequency={};
for(let n of arr1){
    if(frequency[n]){
        frequency[n]++
    } else {
        frequency[n]=1
    }
}
console.log(frequency);


