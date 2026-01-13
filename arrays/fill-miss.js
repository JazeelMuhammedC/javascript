var arr = [1, 2, 3, 5, 6, 7]
//output=[1 2 3 5 6 7]
//        0 1 2 3 4 5
//        L R

var left = 0
var right = left + 1

while (left < arr.length - 1) {
    let difference = arr[right] - arr[left]
    if (difference != 1) {
        console.log(`${arr[left] + 1} is missing`);
        break

    }
    left++
    right++
}

