
function vowelCount(word){
    let count=0
    for(let ch of word){
        if(ch=="a"||ch=="e"||ch=="i"||ch=="o"||ch=="u"){
            count++
        }
    }
    console.log(count)
    
}


vowelCount("Hello world")