var arr = [1, 2, 3, 4, 5, 6]

var target = 9

var left = 0
var right = arr.length - 1;

while (left < right) {

    let curSum = arr[left] + arr[right]

    if (curSum == target) {
        console.log(arr[left], arr[right]);
        break;
    }
    else if (curSum < target) {
        left++
    }
    else {
        right++
    }
}
