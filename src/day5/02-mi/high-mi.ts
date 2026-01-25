/*
Why this has high MI:
- Flat structure (no nesting)
- Fewer tokens
- Easy to read and understand
*/

type Order = {
    items?: string[];
};

export function processGood(order: Order | null): void {
    if (!order?.items?.length) return;

    order.items
        .filter(item => item === "Electronics")
        .forEach(() => console.log("Electronic item found"));
}
