var expense = {
    jazeel: 780,
    nazim: 680,
    uncle: 1000,
    mahin: 500,
    amal: 750,
    thusar: 1500
}

//total expense 

var total = 0;

for (let key in expense) {
    total += expense[key]
}

console.log("total expense =", total);


// who paid  Most

var topMost = 0

for (let key in expense) {
    let currentPrice = expense[key]
    if (currentPrice > topMost) {
        topMost = currentPrice
    }

}
for (let key in expense) {
    let currentPrice = expense[key]
    if (topMost == currentPrice) {
        console.log(key, currentPrice);

    }
}

//split

var split = total / Object.entries(expense).length
console.log("Split Amount", split)


//splitWise

var splitWise = {}

for (let user in expense) {
    let amount = expense[user]
    splitWise[user] = split - amount
}
console.log(splitWise);
