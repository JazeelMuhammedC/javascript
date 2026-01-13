var n = 9;

for (let r = 1; r <= n; r++) {
  let pattern = "";

  for (let c = 1; c <= n; c++) {
    if (r+c==6 || r + c == 14 || c-r == 4||r-c==4) {
      pattern += "* ";
    } else {
      pattern += "  ";
    }
  }

  console.log(pattern);
}
