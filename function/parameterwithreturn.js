// // function cube(num){

// //     return num**3
// // }

// // console.log(cube(5));
// // console.log(cube(7));
// // console.log(cube(100));
// // console.log(cube(77336608180));

// function isOdd(num){
//   return num%2!=0?true:false
// }

// console.log(isOdd(99));


function numberCheck(num){
    if (num>0){
        return "positive"
    }
    else if(num<0){
        return "negative"
    }
    else if(num==0){
        return "Zero"
    }
    else{
        return "invalid"
    }
}

console.log(numberCheck(5));
