// Print each character of the string "HELLO" using a while loop without array indexing and console.charAt() method or any built-in string methods.

var char = "HELLO";

var i = 0;
while (i < char.length) {//loop runs until i is less than length of string // 0<5 true 1<5 true 2<5 true 3<5 true 4<5 true 5<5 false
    console.log(char[i]);//print character at index i // H E L L O
    i++;//increment i by 1 // i=1 i=2 i=3 i=4 i=5
}   
// Expected Output:
// H
// E
// L
// L
// O