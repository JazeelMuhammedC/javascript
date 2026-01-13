var num=402

var reversedNumber=0;

while(num>0){ //loop runs until num becomes 0 402>0 true 40>0 true 4>0 true 0>0 false
    var digit=num%10;//get last digit 402%10=2 40%10=0 4%10=4
    reversedNumber=reversedNumber*10+digit; //0*10+2=2 2*10+0=20 20*10+4=204
    num=Math.floor(num/10); //remove last digit 402/10=40.2 floor=40    40/10=4 floor=4 4/10=0.4 floor=0
}

console.log(reversedNumber);    //output:204