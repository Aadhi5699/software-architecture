class Animal {
    name: string = "Animal";
}

class Dog extends Animal {
    bark() {
        console.log("Woof");
    }
}

// Invariant example using generics
class Box<T> {
    constructor(public value: T) { }
}

const dogBox = new Box<Dog>(new Dog());

// Invariance: this is NOT allowed
// const animalBox: Box<Animal> = dogBox;

// Why?
// Because Box<T> is invariant in T by default
