// hoisting in arrow function doesn't work
console.log(add(100, 400));

let add = (n1, n2) => n1 + n2 ? n1 : n2

//hoisting in normal function will work
console.log(add(100, 400));

function add(n1, n2) {

    return n1+n2
}
console.log(add(45,75));
