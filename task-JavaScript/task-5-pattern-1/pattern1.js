//pattern-print sum of pairs

for(let r =1; r<=3;r++){
    let pattern=""
    for(let c=1;c<=3;c++){
        n=`${r}+${c}=${r+c} `
        pattern+=n 

    }
    console.log(pattern);
    
}