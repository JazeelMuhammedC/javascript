

function anagramWords(word1,word2){
   let isAnagram=true
   for(let ch of word1){
      if(word2.indexOf(ch)==-1){
         isAnagram=false;
      }
   }
   for(let ch of word2){
      if(word1.indexOf(ch)==-1){
         isAnagram=false;
      }
   }
   return isAnagram
}
console.log(anagramWords("silent","listen"));


