//1. Create an object to store student details such as name, age, and course.
var student={
    name:"nazim",
    age:21,
    course:"mearn"
}
student["phoneNo"]=123456789
// console.log(student);
// //2. Access and display the name property from an object.
// console.log(student.name);
// //3. Add a new property called email to an existing object.
// student.email="nazim@gmail.com"
// console.log(student);
// //4. Update the age value in an object. 
console.log(student);
student.phoneNo=987654321
// student.age=22
// console.log(student);

//5. Delete the phone number property from an object.
delete student.phoneNo
// console.log(student);

//6. Display all keys present in an object.
for(let key in student){
    // console.log(key);
}   
//7. Display all values present in an object.
for(let key in student){
    // console.log(student[key]);
}
//8. Check whether a property called address exists in an object.
if("address" in student){
    console.log("address is present");
}
//9. Count the total number of properties in an object.
let count=0
for(let key in student){
    count++
}

//10. Loop through an object and display each key and its value.
for(let key in student){
    console.log(key,":",student[key]);
}