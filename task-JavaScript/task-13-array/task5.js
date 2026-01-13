//5. Given an array of strings, display the string with the maximum length.
var colors=["red",'blue','red','green','blacker','blue','red']

var largest=""

for(let n of colors){
    if(n.length>largest.length){
        largest=n
    }
}
console.log(largest);
