/*
Count the giggles
Ask the user: “Are you still giggling? (yes/no)”
Count how many times they said “yes”.
When done, print: “That’s X giggles. You’re hilarious!”
*/

var answer = "";
var giggleCount = 0;
while (answer.toLowerCase() !== "no") {
    answer = prompt("Are you still giggling? (yes/no)");
    if (answer.toLowerCase() === "yes") {
        giggleCount++;
    }   
}
console.log("That's " + giggleCount + " giggles. You're hilarious!");

