var product = {

    "code": "56891",
    "title": "trimmer",
    "Price": 2499,
    "color": "blue"
}
console.log(product.Price);
console.log(product["color"]);

//to check attribute/properties is exist or not

if("offer" in product){
    console.log("Exist");
    
}
else{
    console.log("Not Exist");
    
}

//adding attribute/properties

product.offer=500

console.log(product);


//updating value

product.Price+=5000

console.log(product);

// add new attribute/properties quantity as 10 if quantity not exist else update quantity as current quantity + 10

if("quantity" in product){
    
    product.quantity+=10 // updating
}
else{
    product.quantity=10 //adding
}

console.log(product);


