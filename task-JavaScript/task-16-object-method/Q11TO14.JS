// 11. Convert an object into an array of values.
// 12. Convert an object into an array of key–value pairs.
// 13. Create an empty object and add properties dynamically.
// 14. Compare two objects for equality (basic comparison).
// 15. Nest one object inside another object.

//11. Convert an object into an array of values.
var student={
    name:"nazim",
    age:21,
    course:"mearn"
}
var valuesArray=Object.values(student)
console.log(valuesArray);

//12. Convert an object into an array of key–value pairs.
var keyValueArray=Object.entries(student)
console.log(keyValueArray);

//13. Create an empty object and add properties dynamically.
var car={}
car.make="Toyota"   
car.model="Camry"
car.year=2020
console.log(car);
//14. Compare two objects for equality (basic comparison).
var obj1={a:1,b:2,c:3}
var obj2={a:1,b:2,c:3}
function areObjectsEqual(o1,o2){
    var keys1=Object.keys(o1)
    var keys2=Object.keys(o2)       
    if(keys1.length!==keys2.length){ //comparing length
        return false
    }   
    for(let key of keys1){//comparing values
        if(o1[key]!==o2[key]){
            return false
        }
    }
    return true
}
console.log(areObjectsEqual(obj1,obj2)); //true

