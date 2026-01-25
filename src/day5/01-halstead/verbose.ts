export function verboseCalc(): void {
    const a = 3;
    const b = 4;

    const squareA = a * a;
    const squareB = b * b;

    const sum = squareA + squareB;
    const result = Math.sqrt(sum);

    console.log(result);
}
