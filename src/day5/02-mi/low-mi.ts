/*
Why this has low MI:
- Deeply nested conditions
- Multiple null/undefined checks
- Verbose logic (Halstead)
*/

type Order = {
    items?: string[];
};

export function processBad(order: Order | null): void {
    if (order !== null) {
        if (order.items !== undefined) {
            for (const item of order.items) {
                if (item === "Electronics") {
                    console.log("Electronic item found");
                }
            }
        }
    }
}
