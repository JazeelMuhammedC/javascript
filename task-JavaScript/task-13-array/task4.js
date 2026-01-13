//Write a program to count how many times a specific element appears in an array.

var color=["red",'blue','red','green','black','blue','red']

var element='red'
var count=0;

for(let n of color){
    if(n==element){
        count++
    }
}
console.log(count);
