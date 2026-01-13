//15. Given an array of numbers, check whether all elements are unique.

var arr = [1,2,3,2,4,5,1,3,6,4,7];
var isUnique = true;

for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
            isUnique = false;
            break;
        }
    }
}

console.log(isUnique ? "All unique" : "Not unique");

