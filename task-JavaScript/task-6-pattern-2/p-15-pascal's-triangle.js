let n = 4;

for (let i = 0; i < n; i++) {
  let line = "";
  for (let s = 0; s < n - i - 1; s++) {
    line += " ";
  }
  line += 11 ** i;


  console.log(line);
}
