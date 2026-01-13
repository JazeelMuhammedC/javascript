//hollow-SR

for(let r =1; r<=4;r++){
    let pattern=""
    for(let c=1;c<=4;c++){
        
    if(r==1||r==4||c==4||c==1){
        pattern+="R "
    }
    else{
        pattern+="S "
    }
    }
    console.log(pattern);
    
}