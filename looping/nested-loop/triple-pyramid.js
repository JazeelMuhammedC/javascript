for (let row = 1; row <= 5; row++) {// for row template
    let pattern = ""
    for (let space = 1; space <= 5 - row; space++) {//for space is decreasing
        pattern += " "
    }
    for (let col = 1; col <= row; col++) {//for print astric
        pattern += "* "
    }

    console.log(pattern);

}