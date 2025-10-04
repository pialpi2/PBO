class Person {
    constructor(name) {
        this.name = name;
    }

    getinformation() {
        console.log(`This person is ${this.name}`);
    }
}

// child class
class Professor extends Person {
    constructor(name, teaches) {
        super(name);
        this.teaches = teaches;
    }

    introduceSelf() {
        console.log(`My name is ${this.name}, and I will be your ${this.teaches} professor`);
    }
}

const ema = new Professor("Ema", "Math");
console.log(ema.getinformation());
console.log(ema.introduceSelf());
