for(let row=1;row<=4;row++){
    let pattern=""
    for(let col=1;col<=4;col++){
        if(row+col<=5){
            pattern+="# \t"
        }
    }
    console.log(pattern);
    
}