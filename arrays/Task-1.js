// o/p =[-1,-1,0,0]
var arr=[-1,0,-1,0]
var output=[]

for(let num of arr){
    if(num<0){
        output.unshift(-1)
    }
    else{
        output.push(0)
    }
}
console.log(output);
