import { AuthService } from "../auth/auth.js";
import { Database } from "../db/database.js";
import { Emailer } from "../email/emailer.js";

export class Coordinator {
    run() {
        new AuthService();
        new Database();
        new Emailer();
    }
}
