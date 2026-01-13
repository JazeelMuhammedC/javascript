var expenses = {
    prabhinav: 560,
    venkitesh: 500,
    roshan: 120,
    goutham: 340,
    thushar: 670,
    arun: 67,
    jazeel: 480,
    nazim: 340,
    yadhu: 0,
    amal: 0,
    catherin: 0,
    reshmi: 0,
    sreelakshmi: 0
}

//unpaid students names
var unpaidStudents = Object.entries(expenses).filter(item => item[1] == 0)
console.log(unpaidStudents);

//paid students names

var paidStudents = Object.entries(expenses).filter(item => item[1] > 0)
console.log(paidStudents);

//Display Students Who Paid > 250

var Students = Object.entries(expenses).filter(item => item[1] > 250)
console.log(Students);

// Find Total Expenses

var totalExpenses = Object.values(expenses).reduce((sum,e)=>sum+e,0)
console.log(totalExpenses);

// Find IndividualSplit Expenses

var individualSplit=totalExpenses/Object.entries(expenses).length
individualSplit=Math.round(individualSplit)
// SplitWise

var splitWise={}

for(let [k,v] of Object.entries(expenses)){
    splitWise[k]=individualSplit-v
}
console.log(splitWise);
