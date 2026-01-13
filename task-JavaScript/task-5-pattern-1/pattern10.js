/*

A B C D
B C D A
C D A B
D A B C

*/
for(let r=1;r<=4;r++){
    let pattern=""
    for(let c=1;c<=4;c++){
        if(r+c==2){
            pattern+="A"
        }
        else if(r+c==3){
            pattern+="B"
        }
        else if(r+c==4){
            pattern+="C"
        }
        else if(r+c==5){
            pattern+="D"
        }
        else if(r+c==6){
            pattern+="A"
        }
        else if(r+c==7){
            pattern+="B"
        }
         else if(r+c==8){
            pattern+="C"
        }
    }
    console.log(pattern);
}
