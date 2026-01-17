// POOR: High WMC
export class Processor {
    process(): void {
        if (true) {
            if (true) {
                console.log("Complex logic");
            }
        }
    }
}

// GOOD: Lower WMC
export class CleanProcessor {
    process(): void {
        if (!this.validate()) return;
        this.execute();
    }

    private validate(): boolean {
        return true;
    }

    private execute(): void {
        console.log("Clean logic");
    }
}
