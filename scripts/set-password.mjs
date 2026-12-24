// Sets or resets the studio admin password: npm run admin
import { DatabaseSync } from "node:sqlite";
import { existsSync } from "node:fs";
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";
import path from "node:path";

const file = path.resolve(process.env.DATA_DIR || path.join(import.meta.dirname, "..", "data"), "blp.db");
if (!existsSync(file)) { console.error("Start the website and open it once, then run this again."); process.exit(1); }
const rl = createInterface({ input: process.stdin, output: process.stdout });
const pw = await rl.question("New admin password (at least 10 characters): ");
rl.close();
if (pw.length < 10) { console.error("That is too short. Nothing was changed."); process.exit(1); }
const salt = randomBytes(16).toString("hex");
const db = new DatabaseSync(file);
db.exec("PRAGMA busy_timeout = 5000");
db.prepare("INSERT INTO settings VALUES ('admin',?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(JSON.stringify(`${salt}:${scryptSync(pw, salt, 64).toString("hex")}`));
db.exec("DELETE FROM sessions");
db.close();
console.log("Password saved. Sign in at /admin");
