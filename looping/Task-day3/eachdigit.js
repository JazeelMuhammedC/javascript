var num =9873465;
var count =0
var new_num=toString(num)

for(let i = 1; i<=new_num.length;i++){
    if(num!=0){

        num=Math.floor(num/10);
        count++
    }
}
console.log(count);
