export function checkNested(x: number): void {
    if (x > 0) {
        if (x < 100) {
            if (x % 2 === 0) {
                console.log("Even, positive, small");
            }
        }
    }
}
