var text = "pneumonoultramicroscopicsilicovolcanoconiosis"
var vcount = 0
var ccount =0

for (let ch of text) {
   
    if (ch == "A" || ch == "E" || ch == "I" || ch == "O" || ch == "U" || ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
        vcount++
    }
    else{
        ccount+=1
    }
    
}
console.log(`consonent ${ccount}`);
console.log(`vowels ${vcount}`);

