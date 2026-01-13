var text = "pneumonoultramicroscopicsilicovolcanoconiosis"
var count = 0

for (let ch of text) {
   
    if (ch == "A" || ch == "E" || ch == "I" || ch == "O" || ch == "U" || ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
  
    }
    else{
        count+=1
    }
    
}
console.log(count);
