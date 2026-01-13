class Student {
    setStudent(name,age, course, year) {

        this.name = name
        this.age = age
        this.course = course
        this.year = year
    }
    displayStudent() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.course);
        console.log(this.year);
    }

}

var UncleInstance = new Student()

UncleInstance.setStudent("uncle Arun",36,"thengkeyattam",2012)

UncleInstance.displayStudent()