var num=0//0
for(let r=1;r<=4;r++){//r=1 r=2 r=3
    let pattern=""//  
    for(let c=1;c<=r;c++){// c=1 1<3  c=2 2<3 c=3 3<=3 c=4 4<=3
        num++ //3+1=4 4+1=5  5+1=6
        pattern=pattern+num// 4 5 6
}
    console.log(pattern);//1 -> //2,3 -> //4 5 6
    
}