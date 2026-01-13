var arr = [10,20,30,40,50]

var num =0;
for(let i=0; i<arr.length;i++){
    if(num<=arr[i]){//0<=  10
        num=arr[i]
    }
}
console.log(num);
