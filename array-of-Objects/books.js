var movies = [
    {
        id: 1,
        title: "Drishyam",
        director: "Jeethu Joseph",
        price: 250,
        genre: "Thriller",
        language: "Malayalam"
    },
    {
        id: 2,
        title: "Premam",
        director: "Alphonse Puthren",
        price: 200,
        genre: "Romance",
        language: "Malayalam"
    },
    {
        id: 3,
        title: "Inception",
        director: "Christopher Nolan",
        price: 450,
        genre: "Science Fiction",
        language: "English"
    },
    {
        id: 4,
        title: "Interstellar",
        director: "Christopher Nolan",
        price: 500,
        genre: "Sci-Fi/Drama",
        language: "English"
    },
    {
        id: 5,
        title: "Bangalore Days",
        director: "Anjali Menon",
        price: 300,
        genre: "Drama",
        language: "Malayalam"
    },
    {
        id: 6,
        title: "Lucifer",
        director: "Prithviraj Sukumaran",
        price: 350,
        genre: "Action/Thriller",
        language: "Malayalam"
    },
    {
        id: 7,
        title: "Charlie",
        director: "Martin Prakkat",
        price: 280,
        genre: "Romance/Drama",
        language: "Malayalam"
    },
    {
        id: 8,
        title: "Joker",
        director: "Todd Phillips",
        price: 420,
        genre: "Psychological Thriller",
        language: "English"
    },
    {
        id: 9,
        title: "Avengers: Endgame",
        director: "Anthony Russo, Joe Russo",
        price: 550,
        genre: "Action/Fantasy",
        language: "English"
    },
    {
        id: 10,
        title: "KGF: Chapter 1",
        director: "Prashanth Neel",
        price: 380,
        genre: "Action",
        language: "Kannada"
    },
    {
        id: 11,
        title: "Bahubali: The Beginning",
        director: "S. S. Rajamouli",
        price: 480,
        genre: "Epic/Fantasy",
        language: "Telugu"
    },
    {
        id: 12,
        title: "Forrest Gump",
        director: "Robert Zemeckis",
        price: 400,
        genre: "Drama",
        language: "English"
    },
    {
        id: 13,
        title: "Titanic",
        director: "James Cameron",
        price: 370,
        genre: "Romance/Drama",
        language: "English"
    },
    {
        id: 14,
        title: "Uyare",
        director: "Manu Ashokan",
        price: 260,
        genre: "Drama",
        language: "Malayalam"
    },
    {
        id: 15,
        title: "Minnal Murali",
        director: "Basil Joseph",
        price: 320,
        genre: "Superhero/Fantasy",
        language: "Malayalam"
    }
];


movies.sort((m1, m2) => m1.title.localeCompare(m2.title))

console.log(movies);

//language summary 

var languageCount = {}

for (let m of movies) {
    let lang = m.language
    if (lang in languageCount) {
        languageCount[lang] += 1
    }
    else {
        languageCount[lang] = 1
    }
}

console.log(languageCount);

//most count and least count

var mostCount = Object.entries(languageCount).reduce((l1, l2) => l1[1] > l2[1] ? l1 : l2)
console.log(mostCount);

var leastCount = Object.entries(languageCount).reduce((l1, l2) => l1[1] < l2[1] ? l1 : l2)
console.log(leastCount);

