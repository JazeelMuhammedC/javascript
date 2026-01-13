var arr1=[12,35,786,2,9,83,42];
var largest=0
var smallest=arr1[1];

for(let n of arr1){
    if(n>largest){
        largest=n
    }
    else if(n<smallest){
        smallest=n
    }

}
console.log(`largest=${largest}`);
console.log(`smallest=${smallest}`);
