var orders = {
    pizza: 10,
    burger: 20,
    pepsi: 25,
    shawarma: 27
}

var newOrder = "burger"
var quantity = 2

if (newOrder in orders) {
    orders[newOrder] += quantity //updating
}
else {
    orders[newOrder] = quantity // adding
}

console.log(orders);
