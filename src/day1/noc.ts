// POOR: Concrete base with children
export class BaseShape {
    draw(): void {
        console.log("Drawing shape");
    }
}

export class Circle extends BaseShape { }
export class Square extends BaseShape { }

// GOOD: Interface with children
export interface Shape {
    draw(): void;
}

export class GoodCircle implements Shape {
    draw() { }
}

export class GoodSquare implements Shape {
    draw() { }
}
