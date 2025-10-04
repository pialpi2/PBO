class Enemys {
    constructor(name) {
        this.name = name;   
        this.speed = 2;     
        this.attackenemy = 5;    
        this.health = 100; 
        this.defend = 2;   
    }

    attack() {
        console.log(`enemy attack! attack = ${this.attackenemy}`);
    }

    walk() {
        console.log(`enemy walk, speed = ${this.speed}`);
    }

    dash() {
        console.log(`enemy dash, speed = ${this.speed + 3}`);
    }

    getInformation() {
        console.log(`${this.name} memiliki speed = 2, attack = 5, health = 100, dan defend = 2`);
    }

}

const enemys = new Enemys("wizard");
enemys.attack();
enemys.walk();
enemys.dash();
enemys.getInformation();