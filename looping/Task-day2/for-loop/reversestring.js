var char = "HELLO";
var reversedString = "";//empty string to store reversed string
for (var i = char.length - 1; i >= 0; i--) { //loop starts from last index to 0
    reversedString += char[i]; //append character at index i to reversedString
}   
console.log("Reversed String is: " + reversedString);
// Output: OLLEH