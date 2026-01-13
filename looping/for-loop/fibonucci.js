var limit = 10;

var prev = 0;

var cur = 1;

console.log(prev);//0
console.log(cur);//1

for (i = 2; i <= limit; i++) {//2<10
    let next = prev + cur;//0+1 //1+1 //1+2 //2+3
    console.log(next);//1
    prev = cur;//0=1
    cur = next;//1=1
}

