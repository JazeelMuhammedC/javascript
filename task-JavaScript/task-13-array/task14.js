//Write a program to find the index of an element without using built-in index methods.

var color=["red",'blue','green','black']

var element="green"

for(let i=0;i<color.length;i++){
    if(element==color[i]){
        console.log(i);
    }
}
