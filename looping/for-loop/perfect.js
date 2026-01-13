var num = 4;

var sum = 0;

for (let i = 1;i<num;i++){//i=1 i=2 i=3 
    if(num%i==0){//4%1==0-T 4%2==0-T 4%3==0-F
        sum+=i//sum=0+1->1 sum=1+2->3
    }
}
console.log(sum==num?`perfect number`:`not perfect number`);
