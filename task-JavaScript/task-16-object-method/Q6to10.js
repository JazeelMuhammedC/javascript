var student={
    name:"nazim",
    age:21,
    course:"mearn"
}
//6. Delete the age property from an object.
delete student.age
console.log(student);
//7. Check whether a property phone exists in an object.
if("phone" in student){
    console.log("phone is present");
}else{
    console.log("phone is not present");
}
//8. Write a program to iterate over all properties of an object using for...in.
for(let key in student){
    console.log(key,":",student[key]);
}
//9. Count the total number of properties in an object.
let count=0
for(let key in student){
    count++
}   
console.log("Total properties:",count);
//10. Create a method inside an object that returns the student's details as a formatted string.
student.getDetails=function(){
    return `Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`;
}
console.log(student.getDetails());