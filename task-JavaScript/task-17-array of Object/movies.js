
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



// 1. Display all movie titles using map().
// var movieTitles = movies.map(m=>m.title);
// console.log(movieTitles);

// // 2. Find all movies where the language is "Malayalam".
// var malayalamMovies=movies.filter(m=>m.language=="Malayalam").map(m=>m.title)
// console.log(malayalamMovies);

// // 3. Find all movies with a price greater than 300.
// var costlyMovies=movies.filter(m=>m.price>300).map(m=>m.title)
// console.log(costlyMovies);

// 4. Display the title and director of all English movies.
// var engMovies=movies.filter(m=>m.language=="English").map(m=>[m.title,m.director])
// console.log("English Movies-",engMovies);


// 5. Find the total price of all movies using reduce().
// var totalPrice=movies.reduce((acc,m)=>acc+m.price,0)
// console.log("Total Price of all movies-",totalPrice);

// // 6. Find the average price of all movies.
// var avgPrice=totalPrice/movies.map(m=>m.title).length
// console.log(avgPrice);

// // 7. Find the movie with the highest price.
// var costlyMovie=movies.reduce((m1,m2)=>m1.price>m2.price?m1:m2).title
// console.log(costlyMovie);

// // 8. Find the movie with the lowest price.
// var smallMovies=movies.reduce((m1,m2)=>m1.price<m2.price?m1:m2).title
// console.log(smallMovies);

// // 9. Find all movies directed by Christopher Nolan.
// var nolanMovies=movies.filter(m=>m.director=="Christopher Nolan").map(m=>m.title)
// console.log("Christopher Nolan Movies=> ",nolanMovies);

// 10. Count how many movies are in English and how many are in Malayalam.
// var englangCount=movies.filter(m=>m.language=="English").length
// var malyalamlangCount=movies.filter(m=>m.language=="Malayalam").length

// console.log("English Movies-",englangCount);
// console.log("Malayalam movies-",malyalamlangCount);


// // 11. Sort the movies by price in ascending order.
// var lowtoHigh=movies.sort((m1,m2)=>m1.price-m2.price).map(m=>m.title)
// console.log(lowtoHigh);

// // 12. Sort the movies by title in alphabetical order.
var alphabatically=movies.sort((m1,m2)=>{
    if(m1.title<m2.title) return -1
    if(m1.title>m2.title) return 1
    return 0
}).map(m=>m.title)
console.log(alphabatically);

// // 13. Find the first movie that belongs to the genre "Thriller".
// var firstThriller=movies.find(m=>m.genre=="Thriller").title
// console.log("first thriller movie=> ",firstThriller);

// // 14. Create a new array containing only movie titles and prices.
// var moviePrice=movies.map(m=>({title:m.title,price:m.price}))
// console.log(moviePrice);

// 15. Check whether any movie price is below 200 (use some()).
var isBelow200=movies.some(m=>m.price<200)
console.log("is any movie price below 200?- ",isBelow200);

