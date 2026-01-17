// POOR: Low cohesion
export class UserManager {
    name: string = "User";
    dbConfig: string = "DB";

    printName(): void {
        console.log(this.name);
    }

    connect(): void {
        console.log(this.dbConfig);
    }
}

// GOOD: High cohesion
export class User {
    name: string = "User";
    printName(): void {
        console.log(this.name);
    }
}

export class DbConnector {
    dbConfig: string = "DB";
    connect(): void {
        console.log(this.dbConfig);
    }
}
