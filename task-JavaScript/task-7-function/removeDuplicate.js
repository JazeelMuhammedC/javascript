function removeDup(word){   
    var pattern=""
    for(let i=0;i<word.length;i++){
        if(word.indexOf(word[i])==i){
            pattern+=word[i]
        }
    }
    return pattern
}
console.log(removeDup("hello"))
