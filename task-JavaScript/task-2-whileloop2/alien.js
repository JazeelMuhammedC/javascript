/*
Alien wants to learn English
Keep asking the user to teach a new English word.
Stop when the user types "enough"
Then print: “Alien: Thank you, human!”

*/
var word = "";
while (word.toLowerCase() !== "enough") {
    word = prompt("Teach me a new English word:");
}   
console.log("Alien: Thank you, human!");

    