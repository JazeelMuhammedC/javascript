/*
var array={

    length,
    push(value)    add value at end of array.
    pop()   removes the last element from an array and returns it.
    unshift(values)     insert new element beginingof the array.
    shift()     Removes the first element from an array and returns it.

    //SEARCH

    index(value)    Returns the index of the first occurrence of a value in an array, or -1 if it is not present.
    lastIndexOf(value)  Returns the index of the last occurrence of a specified value in an array, or -1 if it is not present.
    inlcudes(){}  Determines whether an array includes a certain element, returning true or false as appropriate.

    //EXTRACTING

    slice(start,end)
    splice()
    
}

*/

var foods = ["Dosa", "Pathiri", "Puttu"]

foods.push("Biriyani")
console.log(foods);

foods.pop()
console.log(foods);

foods.unshift("Cutlet")
console.log(foods);

foods.shift()
console.log(foods);

let pos = foods.indexOf("Pathiri")
console.log(pos);

let lastPos = foods.lastIndexOf("Pathiri")
console.log(lastPos);

let isExist = foods.includes("Pathiri")
console.log(isExist);

foods.splice(1,1)
console.log(foods);

let portion=foods.slice(0,1)
console.log(portion);

foods.splice(1,1,"Chutta Kozhi")
console.log(foods);

