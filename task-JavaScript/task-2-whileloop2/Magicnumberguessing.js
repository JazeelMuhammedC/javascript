/*Ask the user to guess the magic number (say, 7).
Keep asking until they guess correctly.
After correct guess, print “You’re a wizard!”

*/

var magicNumber = 7;
var userGuess = null;   
while (userGuess !== magicNumber) {
    userGuess = parseInt(prompt("Guess the magic number:"));
}   
console.log("You're a wizard!");
