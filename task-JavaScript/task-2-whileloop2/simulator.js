/*“Are we there yet?” simulator
Keep printing “Are we there yet?” until the user types “yes”.
Once they do, print: “Finally!”

*/

var answer = "";    
while (answer.toLowerCase() !== "yes") {
    console.log("Are we there yet?");
    answer = prompt("Are we there yet?");
}   