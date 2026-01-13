var n = 7;

for (let r = 1; r <= 4; r++) {
  let pattern = "";

  for (let c = 1; c <= n; c++) {
    if (r == c || r + c == n + 1 || r == 1) {
      pattern += "* ";
    } else {
      pattern += "  ";
    }
  }

  console.log(pattern);
}
