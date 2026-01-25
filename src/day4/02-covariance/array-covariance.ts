class Animal {
    name: string = "Animal";
}

class Dog extends Animal {
    bark() {
        console.log("Woof");
    }
}

const dogs: Dog[] = [new Dog()];

// ✅ Allowed (covariance)
const animals: Animal[] = dogs;

// ❌ Runtime danger
animals.push(new Animal());

// Compiles, but breaks at runtime
// dogs[1].bark();
