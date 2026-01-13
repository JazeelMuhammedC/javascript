function largestNum(num1,num2,num3){
    var largestNum=0
    if(num1>num2&&num1>num3){
        largestNum=num1
    }
    else if(num2>num1&&num2>num3){
        largestNum=num2
    }
    else if(num3>num1&&num3>num2){
        largestNum=num3
    }
    console.log(largestNum)
}
largestNum(10,25,15)
largestNum(55,25,134)
largestNum(100,25,15)