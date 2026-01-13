for (let r = 1; r <= 3; r++) {
    let pattern = ""
    for (let c = 1; c <= 4; c++) {
        if (c % 2 == 0) {
            pattern += "E "
        }
        else {
            pattern += "O "
        }

    }
    console.log(pattern);

}
