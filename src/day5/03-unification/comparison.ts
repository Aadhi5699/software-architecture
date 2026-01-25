/** 
Both: Same logic,Same output
But:First has higher CC,Higher cognitive complexity
*/

export function hardToMaintain(x: number): number {
    if (x > 0) {
        if (x < 100) {
            if (x % 2 === 0) {
                return x * x;
            }
        }
    }
    return 0;
}

export function easyToMaintain(x: number): number {
    if (x <= 0) return 0;
    if (x >= 100) return 0;
    if (x % 2 !== 0) return 0;

    return x * x;
}
