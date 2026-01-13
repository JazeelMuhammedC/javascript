//1. Create an object person with properties name, age, and city.
// 2. How do you access the age property of an object using dot notation?
// 3. How do you access the city property using bracket notation?
// 4. Add a new property email to an existing object.
// 5. Update the value of an object property.


var person={
    name:"Alice",
    age:30,
    city:"New York"
}
// Accessing age property using dot notation
console.log(person.age);
// Accessing city property using bracket notation
console.log(person["city"]);
// Adding a new property email
person.email="nazim@gmail,com"
console.log(person);
// Updating the value of age property
person.age=31
console.log(person);