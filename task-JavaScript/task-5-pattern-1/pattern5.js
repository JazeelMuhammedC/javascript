//hollow box

var n=5
for(let r=1;r<=n;r++){
    let pattern = ""
    for(let c=1; c<=n;c++){

        if(r==1||r==n||c==1||c==n){
            pattern+="1"
        }
        else{
            pattern+="0"
        }
    }
    console.log(pattern);
    
}