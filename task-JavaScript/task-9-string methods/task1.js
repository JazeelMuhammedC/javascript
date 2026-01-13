//1️⃣ Write a JavaScript program to check whether a string contains a given word, ignoring case.

function isWord(word){
    let text="my name is John Cena"
    console.log(text.includes(word)?"Yes":"No");
}

isWord("John")