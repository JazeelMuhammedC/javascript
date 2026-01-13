var laptops = [
    { lapid: 154, brand: "ASUS", rtx: 5090, price: 200000 },
    { lapid: 151, brand: "LENOVO", rtx: 3050, price: 145000 },
    { lapid: 153, brand: "SAMSUNG", rtx: 2050, price: 135000 },
    { lapid: 152, brand: "MSI", rtx: 4090, price: 165000 },
    { lapid: 155, brand: "HP", rtx: 2050, price: 2000 },
]

//Display All Laptops Name

var allLaptops = laptops.map(st => st.brand)
console.log(allLaptops);

//Display  rtx 2050 laptop names
var rtxlp = laptops.filter(lp => lp.rtx == 2050).map(lp => lp.brand)
console.log(rtxlp);

//Display id greater than  153

var below = laptops.filter(lp => lp.lapid > 153).map(lp => lp.brand)
console.log(below);

//sort all brands from low rtx to high

laptops.sort((lp1, lp2) => lp2.rtx - lp1.rtx)
console.log(laptops);

//display highest cost laptops

var costly=laptops.reduce((lp1,lp2)=>lp1.price>lp2.price?lp1:lp2).brand
var highestCost=laptops.filter(lp1=>lp2.price==costly)
console.log(highestCost);

