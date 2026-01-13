//right-triangle

for(let r =1;r<=4;r++){
    let pattern =""
    for(let c = 1;c<=4;c++){
        if(c<=r){
            pattern+="1"
        }
        else{
            pattern+="A"
        }
    }
    console.log(pattern);
    
}