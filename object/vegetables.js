var vegetables = {
    potato: 25,
    onion: 54,
    carrot: 54,
    brinjal: 48
}

for (let key in vegetables) {
    // console.log(key, vegetables[key]);

}

// display all vegetables available under 50

for (let key in vegetables)
    // if (vegetables[key] < 50) {
    //     console.log(key);

    //}

    //Display costly product

    var costlyProduct = 0

for (let key in vegetables) {
    let currentPrice = vegetables[key]
    if (currentPrice > costlyProduct) {
        costlyProduct = currentPrice
    }
}

for (let key in vegetables) {
    let curPrice = vegetables[key]
    if (costlyProduct == curPrice) {
        console.log(key, curPrice);

    }
}
