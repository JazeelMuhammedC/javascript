/*
syntax

variable = (p1,p2,p3...)=>expression

variable = (p1,p2,p3..)=>{
    
    return expression

    }
  
*/

//ADD

let add = (n1, n2) => n1 + n2
console.log(add(15, 30));

//SUB

let sub = (n1, n2) => n1 - n2
console.log(sub(15, 30));

//LAST DIGIT MAX

let lastDigitMax = (n1, n2) => n1 % 10 > n2 % 10 ? n1 : n2
console.log(lastDigitMax(15, 30));


//LAST DIGIT SUM

let lastDigitSum = (n1, n2) => n1 % 10 + n2 % 10 ? n1 : n2
console.log(lastDigitSum(15, 30));


//SQUARE

let square =(n)=>n**2
console.log(square(5));

//MAX TWO

let maxTwo =(n1,n2)=>n1>n2?n1:n2
console.log(maxTwo(15,30));
