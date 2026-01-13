for (let row = 1; row <= 4; row++) {
    let pattern = ""
    for (let col = 1; col <= 4; col++) {
    
        if(col==row){
            pattern+="1 "
        }
        else{
            pattern+="0 "
        }
    }
    console.log(pattern);
    
}