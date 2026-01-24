export class ListManager {
    addRange(items: string[]) {
        items.forEach(i => this.add(i));
    }

    add(item: string) {
        // base logic
    }
}

export class CountedList extends ListManager {
    count = 0;

    override add(item: string) {
        this.count++;
        super.add(item);
    }
}
