var arr1=[22,3,4,6,7,8,9,3323,5,53,23]
var oddCount=0
var evenCount=0
for(let n of arr1){
    if(n%2==0){
        evenCount++
    }
    else{
        oddCount++
    }
}
console.log("odd number",oddCount);
console.log("even number",evenCount);
