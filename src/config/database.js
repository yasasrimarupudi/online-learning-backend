const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

const dbPath = path.resolve(process.cwd(), process.env.DB_PATH || "./database/online_learning.db");
const schemaPath = path.resolve(process.cwd(), "./database/schema.sql");
const seedPath = path.resolve(process.cwd(), "./database/seeds.sql");

if (!fs.existsSync(path.dirname(dbPath))) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(" DB connect error:", err.message);
    return;
  }
  console.log("SQLite connected:", dbPath);

  if (fs.existsSync(schemaPath)) {
    const schema = fs.readFileSync(schemaPath, "utf8");
    db.exec(schema, (err2) => {
      if (err2) console.error("schema.sql error:", err2.message);
      else console.log("Schema applied.");
      // seeds
      if (fs.existsSync(seedPath)) {
        const seeds = fs.readFileSync(seedPath, "utf8");
        db.exec(seeds, (err3) => {
          if (err3) console.error("seeds.sql error:", err3.message);
          else console.log("Seed data inserted.");
        });
      }
    });
  }
});

module.exports = db;
