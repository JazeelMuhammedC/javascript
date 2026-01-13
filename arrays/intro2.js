// var expense = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 11000]
// var total = 0
// for (let e of expense){
//     total+=e
// }

// console.log(`Total Expense =${total}`);

var expense = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 11000]
var maxExp = 0

for (let e of expense) {
    if (e > maxExp) {
        maxExp = e
    }
}

console.log(`Highest Expense =${maxExp}`);

var minexp = expense[0]

for(let e of expense){
    if(e<minexp){
        minexp=e
    }
}
console.log(`Lowest Expense =${minexp}`);
