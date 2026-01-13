//7. Given two arrays, write a program to merge them into a single array.

var arr1=[1,2,3,4]

var arr2=[5,6,7,8]

var mergedArr=[]

for(let n of arr1){
    mergedArr.push(n)
}
for(let n of arr2){
    mergedArr.push(n)
}
console.log(mergedArr);
