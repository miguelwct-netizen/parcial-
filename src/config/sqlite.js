const Database = require('better-sqlite3');

const db = new Database(process.env.SQLITE_FILE || './products.db');

// La tabla se crea sola al iniciar la app
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    description TEXT,
    price       REAL    NOT NULL,
    stock       INTEGER NOT NULL DEFAULT 0,
    created_at  TEXT    DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;