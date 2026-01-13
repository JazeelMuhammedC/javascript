/*
The parrot keeps saying “Polly wants a cracker!”
Ask the user: “Do you want the parrot to stop? (yes/no)”
Keep repeating until they say “yes”.

*/

var answer = "";

while (answer.toLowerCase() !== "yes") {
    console.log("Polly wants a cracker!");
    answer = prompt("Do you want the parrot to stop? (yes/no)");
}   
console.log("The parrot is quiet now.");

