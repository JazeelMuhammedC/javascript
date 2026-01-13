/*
Cookie jar guard
Ask: “Can I eat a cookie?”
If the user says anything except “Yes, just one!”, keep saying “No cookies for you!”
Stop when they say the correct phrase
*/

var answer = "";
while (answer !== "Yes, just one!") {
    answer = prompt("Can I eat a cookie?");
    if (answer !== "Yes, just one!") {
        console.log("No cookies for you!");
    }           
}
console.log("You may have a cookie.");

    