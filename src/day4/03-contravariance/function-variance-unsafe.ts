class Animal {
    name: string = "Animal";
}

class Dog extends Animal {
    bark() { }
}

const handleDog = (dog: Dog) => {
    dog.bark();
};

// ❌ Unsafe: Animal may not be Dog
// const badHandler: (a: Animal) => void = handleDog;
