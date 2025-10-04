class Person {
    constructor(name) {
        this.name = name;

    }

    getinformation(){
        console.log(`This person is ${this.name}`);
    }
}

const person = new Person("Raihan");
console.log(person.getinformation());