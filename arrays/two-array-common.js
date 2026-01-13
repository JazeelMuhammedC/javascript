var array1 = [10, 11, 12, 20, 30]
var array2 = [7, 8, 11, 15, 20, 25]

for (let num of array1) {
    if (array2.includes(num)) {
        console.log(num);

    }
}
