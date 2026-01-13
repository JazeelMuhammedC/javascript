

for(let r=1;r<=5;r++){
    let pattern=""
    for(let c=1;c<=r;c++){
        pattern+=" "
    }
    for(let s=5;s>=r;s--){
    pattern+="* " 
    }
    console.log(pattern);
    
}


for (let r = 1; r <= 5; r++) {
    let pattern = ""
    for (let s = 5; s >= r; s--) {
        pattern += " "
    }
    for (let c = 1; c <= r; c++) {
        pattern += "* "
    }
    console.log(pattern);
}

