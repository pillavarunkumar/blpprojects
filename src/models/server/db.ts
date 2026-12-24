import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

export const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || "data");
/** Vercel cannot keep files, so there the site shows its built-in projects and saves nothing. */
export const SAVES = !process.env.VERCEL;
const SEED = [
  ["the-courtyard-house", "The Courtyard House", "Hyderabad", "Residential", "Interiors", "A swing seat beside a quiet garden court.", "Teak, slate, sandstone", "courtyard-swing"],
  ["linear-house", "Linear House", "Visakhapatnam", "Residential", "Construction", "A shaded family home with a private entry.", "Concrete, teak, glass", "house"],
  ["still-works", "Still Works", "Vijayawada", "Commercial", "Interiors", "Shared desks by the windows, quiet rooms inside.", "Oak, acoustic felt, steel", "office"],
  ["clay-cafe", "Clay Café", "Visakhapatnam", "Commercial", "Interiors", "Cushioned wall seats and small tables.", "Painted wood, printed fabric", "cafe-india"],
  ["garden-villa", "Garden Villa", "Visakhapatnam", "Residential", "Construction", "A bright home built around a garden.", "Clay tile, timber", "garden-house"],
];
/** BLP's own projects, with facts and photos from its Instagram posts. A place is left out where the post does not give one. */
const REAL = [
  ["pm-palem-site", "PM Palem site", "Visakhapatnam", "Residential", "Construction", "Second slab stage.", "blp-pm-palem-4k"],
  ["open-living-room", "Open living room", "", "Residential", "Interiors", "A bare hall turned into a warm living room.", "blp-living-4k"],
  ["anakapalli-building", "Anakapalli building", "Anakapalli", "Residential", "Construction", "Long balconies with wood-look ceilings.", "blp-anakapalli-4k"],
  ["arched-glass-kitchen", "Arched glass kitchen", "Visakhapatnam", "Residential", "Interiors", "Lit glass cabinets with a mirrored splashback.", "blp-arch-cabinet-4k"],
  ["indhu-convention", "Indhu Convention", "Visakhapatnam", "Commercial", "Interiors", "A venue for functions, celebrations and stays. Work is in progress.", "blp-indhu-4k"],
  ["marble-arch-home", "Marble arch home", "", "Residential", "Interiors", "A lit arch, a patterned screen and a layered ceiling.", "blp-arch-4k"],
];
// City and summary that each sample project first shipped with. Only untouched samples are updated.
const OLD_SAMPLES = [
  ["the-courtyard-house", "Bengaluru", "Low seating keeps the garden in view. A wall of concealed storage frees up the centre of the family room."],
  ["linear-house", "Hyderabad", "Deep overhangs shield the upper floor while a recessed entry creates a quiet transition from the street."],
  ["still-works", "Pune", "Shared worktables sit by the windows, with quieter meeting spaces grouped around the core."],
  ["clay-cafe", "Mumbai", "A compact service counter leaves space for long communal tables and a clear route to the entrance."],
  ["garden-villa", "Mysuru", "A sheltered garden separates the guest wing from family rooms and brings daylight into the circulation spaces."],
];

function open() {
  if (SAVES) for (const d of ["uploads", "media"]) mkdirSync(path.join(/*turbopackIgnore: true*/ DATA_DIR, d), { recursive: true });
  const db = new DatabaseSync(SAVES ? path.join(/*turbopackIgnore: true*/ DATA_DIR, "blp.db") : ":memory:");
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, city TEXT NOT NULL, sector TEXT NOT NULL,
      discipline TEXT NOT NULL, summary TEXT NOT NULL, finishes TEXT NOT NULL, photo TEXT NOT NULL,
      sample INTEGER NOT NULL DEFAULT 0, published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY, ref TEXT UNIQUE NOT NULL, created TEXT NOT NULL DEFAULT (datetime('now')),
      status TEXT NOT NULL DEFAULT 'New', notes TEXT NOT NULL DEFAULT '', name TEXT NOT NULL, phone TEXT NOT NULL,
      email TEXT NOT NULL, request TEXT NOT NULL, location TEXT NOT NULL, type TEXT NOT NULL, budget INTEGER, area INTEGER,
      start TEXT NOT NULL, meeting TEXT NOT NULL, description TEXT NOT NULL, estimate TEXT, file TEXT, filename TEXT);
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, expires INTEGER NOT NULL);`);
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('seeded','1')").run().changes) {
    const add = db.prepare("INSERT INTO projects (slug,name,city,sector,discipline,summary,finishes,photo,sample,sort) VALUES (?,?,?,?,?,?,?,?,1,?)");
    SEED.forEach((p, i) => add.run(...p.slice(0, 7), `/photos/${p[7]}.jpg`, i));
  }
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('samples-v2','1')").run().changes) {
    const fix = db.prepare("UPDATE projects SET city = ?, summary = ? WHERE slug = ? AND sample = 1 AND city = ? AND summary = ?");
    for (const [slug, city, summary] of OLD_SAMPLES) { const now = SEED.find((p) => p[0] === slug)!; fix.run(now[2], now[5], slug, city, summary); }
  }
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('samples-v3','1')").run().changes) db.exec("UPDATE projects SET city = 'Visakhapatnam' WHERE city = 'Vizag'");
  // The city was first spelled Vishakhapatnam.
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('spelling-v1','1')").run().changes) db.exec("UPDATE projects SET city = 'Visakhapatnam' WHERE city = 'Vishakhapatnam'; UPDATE enquiries SET location = 'Visakhapatnam' WHERE location = 'Vishakhapatnam'");
  // The sample house now shows an Indian home.
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('samples-v4','1')").run().changes) db.exec("UPDATE projects SET photo = '/photos/house.jpg' WHERE slug = 'linear-house' AND sample = 1 AND photo = '/photos/linear.jpg'");
  // Sample projects now show Indian homes and workplaces, with words to match. Anything edited in admin is left alone.
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('samples-v5','1')").run().changes) {
    const fix = db.prepare("UPDATE projects SET summary = ?, finishes = ?, photo = ? WHERE slug = ? AND sample = 1 AND photo = ?");
    for (const [slug, old] of [["the-courtyard-house", "courtyard"], ["still-works", "works"], ["clay-cafe", "cafe"], ["garden-villa", "villa"]]) { const p = SEED.find((s) => s[0] === slug)!; fix.run(p[5], p[6], `/photos/${p[7]}.jpg`, slug, `/photos/${old}.jpg`); }
  }
  // BLP's own projects take the place of the samples. Samples are hidden, not deleted, and any edited in admin are left alone.
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('real-v1','1')").run().changes) {
    const hide = db.prepare("UPDATE projects SET published = 0, sort = sort + 100 WHERE slug = ? AND sample = 1 AND photo = ?");
    for (const p of SEED) hide.run(p[0], `/photos/${p[7]}.jpg`);
    const add = db.prepare("INSERT OR IGNORE INTO projects (slug,name,city,sector,discipline,summary,finishes,photo,sort) VALUES (?,?,?,?,?,?,'',?,?)");
    REAL.forEach((p, i) => add.run(...p.slice(0, 6), `/photos/${p[6]}.jpg`, i));
  }
  // Sharper photos. The bedroom video is only online in low quality, so a kitchen takes its place.
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('real-v2','1')").run().changes) {
    db.exec("UPDATE projects SET published = 0, sort = 99 WHERE slug = 'hidden-window-bedroom' AND photo = '/photos/blp-bedroom.jpg'");
    const photo = db.prepare("UPDATE projects SET photo = ?, sort = ? WHERE slug = ? AND photo LIKE '/photos/blp-%'");
    REAL.forEach((p, i) => { db.prepare("INSERT OR IGNORE INTO projects (slug,name,city,sector,discipline,summary,finishes,photo,sort) VALUES (?,?,?,?,?,?,'',?,?)").run(...p.slice(0, 6), `/photos/${p[6]}.jpg`, i); photo.run(`/photos/${p[6]}.jpg`, i, p[0]); });
  }
  // 4K versions of the same photos.
  if (db.prepare("INSERT OR IGNORE INTO settings VALUES ('real-v3','1')").run().changes) db.exec("UPDATE projects SET photo = replace(photo, '-hd.jpg', '-4k.jpg') WHERE photo LIKE '/photos/blp-%-hd.jpg'");
  return db;
}
// Opened on first use, and kept across hot reloads.
const store = globalThis as unknown as { blpDb?: DatabaseSync };
export const db = () => (store.blpDb ??= open());
