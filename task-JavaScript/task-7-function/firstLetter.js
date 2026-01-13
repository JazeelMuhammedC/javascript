function firstLetter(word) {
  let arr = word.split(" ");
  let newSentence = "";

  for (let i = 0; i < arr.length; i++) {
    let w = arr[i];
    newSentence += w[0].toUpperCase() + w.slice(1) + " ";
  }

  return newSentence.trim();
}

console.log(firstLetter("i love programming"));
