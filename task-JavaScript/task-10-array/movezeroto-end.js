//Move all zero values to the end of the array while maintaining the order of other elements.
var arr1=[0,1,0,3,12];
var nonZeroArr=[];
var zeroArr=[];
for(let n of arr1){
    if(n===0){
        zeroArr.push(n);
    }
    else{
        nonZeroArr.push(n);
    }
}
var resultArr=nonZeroArr.concat(zeroArr);
console.log(resultArr);