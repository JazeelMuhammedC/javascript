function isPalindromeWord(word) {
    let result = word.toLowerCase().replaceAll(" ", "")
    let out=""

    for (let i = result.length - 1; i >= 0; i--) {
        out+=result[i]

    }
    return out==result
    
}
console.log(isPalindromeWord("A MAN A plan a canal panama"));
console.log(isPalindromeWord("Uncle not come today"));
