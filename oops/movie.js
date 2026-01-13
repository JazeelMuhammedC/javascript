class Movie {
    setMovie(id, title, language, genre) {

        this.id = id
        this.title = title
        this.language = language
        this.genre = genre
    }
    displayMovie() {
        console.log(this.id, this.title, this.language, this.genre);

    }
}

var MovieInstance = new Movie()
var MovieInstance2 = new Movie()

MovieInstance.setMovie(123,"paandippada","malayalam","comedy")

MovieInstance2.setMovie(234,"CID MOOSA","malayalam","comedy")

MovieInstance.displayMovie()
MovieInstance2.displayMovie()