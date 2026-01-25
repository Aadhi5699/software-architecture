/*
Why this is low volume:
- No temporary variables
- Fewer operands and operators
- Fewer tokens to reason about
*/

export function conciseCalc(): void {
    const result = Math.sqrt(3 ** 2 + 4 ** 2);
    console.log(result);
}
