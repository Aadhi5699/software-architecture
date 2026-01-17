class Logger {
    log() { }
}

class Database {
    save() { }
}

// POOR: High CBO
export class OrderService {
    checkout(): void {
        const logger = new Logger();
        const db = new Database();
        db.save();
        logger.log();
    }
}

// GOOD: Low CBO
export interface ILogger {
    log(): void;
}

export interface IDatabase {
    save(): void;
}

export class CleanOrderService {
    constructor(
        private logger: ILogger,
        private db: IDatabase
    ) { }

    checkout(): void {
        this.db.save();
        this.logger.log();
    }
}
