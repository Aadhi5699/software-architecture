// POOR: Deep inheritance
export class Widget { }
export class Button extends Widget { }
export class ActionButton extends Button { }
export class SaveButton extends ActionButton { }

// GOOD: Composition / Interface
export interface Clickable {
    click(): void;
}

export class ComposeButton implements Clickable {
    click(): void {
        console.log("Clicked");
    }
}
