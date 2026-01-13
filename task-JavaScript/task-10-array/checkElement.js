var arr1=[12,35,786,2,9,83,42];
var elementToCheck = 83;
var found = false;

for(let n of arr1){
    if(n === elementToCheck){
        found = true;
        break;
    }
}if(found){
    console.log(`${elementToCheck} is present in the array.`);
} else {
    console.log(`${elementToCheck} is not present in the array.`);
}