var arr1=[12,35,786,2,9,83,42];
var largest=0

for(let n of arr1){
    if(n>largest){
        largest=n
    }
}
console.log(`largest=${largest}`);