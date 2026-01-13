var colors = ["red", "blue", "green", "black", "green", "red", "black", "red"]
var colorCount = {}

for(let c of colors){
    if(c in colorCount){
        colorCount[c]+=1
    }
    else{
        colorCount[c]=1
    }
}

console.log(colorCount);
