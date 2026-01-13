// 15. Nest one object inside another object.
// 16. Use Object.keys() to display all keys of an object.
// 17. Use Object.values() to display all values of an object.
// 18. Use Object.entries() to loop through keys and values.
// 19. Use Object.assign() to copy one object into another.
// 20. Merge two objects using Object.assign().

//15. Nest one object inside another object.
var address={
    street:"123 Main St",
    city:"New York",
    zip:"10001"
}
var person={
    name:"Alice",
    age:30,
    address:address //nesting address object inside person object
}
console.log(person);

//16. Use Object.keys() to display all keys of an object.
var student={
    name:"nazim",   
    age:21,
    course:"mearn"
}
var keysArray=Object.keys(student)
console.log(keysArray);
//17. Use Object.values() to display all values of an object.
var valuesArray=Object.values(student)
console.log(valuesArray);
//18. Use Object.entries() to loop through keys and values