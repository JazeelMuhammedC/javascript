var arr1=[12,35,786,2,9,83,83,3,3,6,42];
var new_arr=[]

for(let i=0;i<arr1.length;i++){
    if(!new_arr.includes(arr1[i])){
        new_arr.push(arr1[i]);
    }           

}       

console.log(new_arr);   