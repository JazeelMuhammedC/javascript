var char="HELLO";
var count=0;
for(var i=0;i<char.length;i++){//loop runs until i is less than length of string // 0<5 true 1<5 true 2<5 true 3<5 true 4<5 true 5<5 false


    if(char[i]=='A' || char[i]=='E' || char[i]=='I' || char[i]=='O' || char[i]=='U'){//check if character at index i is a vowel
        count++;//increment count by 1 // count=1 count=2
    }


}
console.log("Total Vowels in the string is: ",count); 