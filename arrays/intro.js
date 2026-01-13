//ARRAYS

//if we wnats to store and oraganize multiple object with same or different type

//create:var arr=[]

//keeps order

//duplicates allowed

//mutable

// var colors=["red","blue","black"]
// console.log(colors);


//display all expense

//using index

var expense = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 11000]
console.log("iterating array using index");

for (let i = 0; i < expense.length; i++) {
    console.log(expense[i]);

}

//using OF

console.log("iterating array using OF");

for (let e of expense) {
    console.log(e);

}



