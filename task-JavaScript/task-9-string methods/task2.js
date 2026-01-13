//2️⃣ Write a program to count the number of words in a string using string methods

function countWords(str){
    let words=str.split(" ")
    console.log("Number of words:",words.length);
}   
countWords("Welcome to Luminar Technolab")