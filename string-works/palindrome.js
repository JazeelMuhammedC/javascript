// Palindrome

function Ispalindrome(text) {
    let isPword = true
    let rev = ""
    for (let ch of text) {
        rev = ch + rev
    }
    if (rev != text) {
        isPword = false
    }

    return isPword
}

console.log(Ispalindrome("center"));
console.log(Ispalindrome("malayalam"));
console.log(Ispalindrome("racecar"));


