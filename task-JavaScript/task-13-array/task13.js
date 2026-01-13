//13. Given an array of numbers, replace negative numbers with zero.

var numbers=[1,-2,3,-4,5,-6,7,-8]

var num=[]
for(let n of numbers){
    if(n<0){
        num.push(0)
    }
    else{
        num.push(n)
    }
}
console.log(num);
