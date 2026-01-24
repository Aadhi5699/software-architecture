export function validate(x: number): void {
    if (x > 0) {
        console.log("Positive");
    }

    if (x % 2 === 0) {
        console.log("Even");
    }
}
