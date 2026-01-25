class Animal {
    name: string = "Animal";
}

class Dog extends Animal {
    bark() { }
}

// BAD API: exposes mutable array
class DogRegistry {
    dogs: Dog[] = [];

    addDog(dog: Dog) {
        this.dogs.push(dog);
    }
}

// GOOD API: readonly exposure
class SafeDogRegistry {
    private dogs: Dog[] = [];

    addDog(dog: Dog) {
        this.dogs.push(dog);
    }

    getDogs(): readonly Dog[] {
        return this.dogs;
    }
}
