// // Pangram
// var word = "the quick brown fox jumps over lazy dog"
// var alphabets = "abcdefghijklmnopqrstuvwxyz"
// var isPangram = true
// for (let ch of alphabets) {

//     if (word.indexOf(ch) == -1) {
//         isPangram = false
//         break
//     }
// }

// console.log(isPangram);


function isPangram(word){

    let PangramWord = true;

    let alphabets="abcdefghijklmnopqrstuvwxyz"

    for(let ch of alphabets){
        if(word.indexOf(ch)==-1){
            PangramWord=false
            break
        }
    }


    return PangramWord
}
console.log(isPangram("the quick brown fox jumps over lazy dog"));
