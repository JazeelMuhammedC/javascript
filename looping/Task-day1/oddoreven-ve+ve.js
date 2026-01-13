
var n = -4;
var type = "";
if (n % 2 === 0) {
    type = "even";
} else {
    type = "odd";
}
if (n > 0) {
    console.log("The number is", type, "and positive.");
} else if (n < 0) {
    console.log("The number is", type, "and negative.");
} else {
    console.log("The numberiszero.");
}