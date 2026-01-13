// 5️⃣ Write a JavaScript program to capitali,ze the first letter of each word using string methods.

let text="welcome to luminar technolab"
let words=text.split(" ")
for(let i=0;i<words.length;i++){
    words[i]=words[i].charAt(0).toUpperCase()+words[i].slice(1)
}   
let capitalized_text=words.join(" ")
console.log("Capitalized Text:",capitalized_text);