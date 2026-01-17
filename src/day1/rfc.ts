// POOR: High RFC
export class OrderProcessor {
    process(): void {
        auth();
        connectDb();
        saveDb();
        sendEmail();
        log();
    }
}

// GOOD: Low RFC
export class CleanProcessor {
    process(): void {
        transactionFacade();
    }
}

// Mocked external calls
function auth() { }
function connectDb() { }
function saveDb() { }
function sendEmail() { }
function log() { }
function transactionFacade() { }
