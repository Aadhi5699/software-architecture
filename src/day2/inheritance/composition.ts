export interface IList {
    add(item: string): void;
}

export class CountedListWrapper implements IList {
    private items: string[] = [];

    add(item: string): void {
        this.items.push(item);
    }
}
