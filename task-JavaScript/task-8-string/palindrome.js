//1️⃣ Write a JavaScript program to check whether a given string is a palindrome or not.

function palindrome(word){
    let newword=word.toLowerCase().replaceAll(" ","")
    let rev=""

    for(let ch of word){
        rev=ch+rev
    }
    return rev==newword?"palindrome":"not palindrome"
}

console.log(palindrome("malayalam"));
