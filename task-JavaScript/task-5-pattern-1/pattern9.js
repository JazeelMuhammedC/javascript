/*
A A A A
B B B B
C C C C
D D D D
*/
var n ="ABCD"

for(let k of n){
    let pattern=""
    for(let c=1;c<=4;c++){

        pattern+=k;

    }
    console.log(pattern);
    k++
    
}