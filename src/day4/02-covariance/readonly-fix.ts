class Animal {
    name: string = "Animal";
}

class Dog extends Animal { }

const dogs: readonly Dog[] = [new Dog()];

// Safe covariance
const animals: readonly Animal[] = dogs;

// ❌ Mutation prevented
// animals.push(new Animal());
