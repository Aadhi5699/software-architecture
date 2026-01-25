class Animal {
    name: string = "Animal";
}

class Dog extends Animal {
    bark() { }
}

type DogHandler = (dog: Dog) => void;

const handleAnimal = (animal: Animal) => {
    console.log(animal.name);
};

// ✅ Safe: parameter is more general
const handler: DogHandler = handleAnimal;

handler(new Dog());
