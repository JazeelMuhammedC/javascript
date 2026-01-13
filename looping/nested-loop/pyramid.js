for (let row = 1; row <= 5; row++) {
    let pattern = ""
    for (let col = 1; col <= 9; col++) {
        if ((row == 5 && col % 2 != 0) || row + col == 6 || col - row == 4) {
            pattern += " * "
        }
        else {
            pattern += "   "
        }
        

    }
    console.log(pattern);
}