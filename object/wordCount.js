var text = "this is a javascript program this javascript program is simple"

var word = text.split(" ")// convert into array by using split

var wordCount = {}// empty object

for (let w of word) {//iterating w in word

    if (w in wordCount) {// checking w in wordcount
        wordCount[w] += 1//updating
    }
    else {
        wordCount[w] = 1//adding
    }
}

console.log(wordCount);
