//cross pattern

for(let r=1;r<=5;r++){
    let pattern=""
    for(let c=1;c<=5;c++){
        if(r==3||c==3){
            pattern+="1"
        }
        else{
            pattern+="0"
        }
    }
    console.log(pattern);
    
}