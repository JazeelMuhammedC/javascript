// Display duplicate numbers
var arr = [10, 11, 11, 12, 12, 13, 13, 14, 15, 15]
var left = 0
var right = left + 1;

while (left < arr.length - 1) {

    let difference = arr[right] - arr[left]
    if (difference == 0) {
        console.log(`${arr[left]}`);

    }
    left++
    right++
}