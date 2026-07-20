import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

let db: Database.Database | null = null;

export function getDb(customPath?: string): Database.Database {
  if (db) return db;

  const dbPath =
    customPath ||
    process.env.DATABASE_PATH ||
    path.join(process.cwd(), 'database', 'tickets.db');

  if (!fs.existsSync(dbPath)) {
    throw new Error(
      `Database not found at ${dbPath}. Run "npm run db:setup" first.`
    );
  }

  db = new Database(dbPath);
  db.pragma('foreign_keys = ON');
  return db;
}

export function resetDb(): void {
  if (db) {
    db.close();
    db = null;
  }
}

export function initTestDb(dbPath: string): Database.Database {
  resetDb();
  const schema = fs.readFileSync(
    path.join(process.cwd(), 'database', 'schema.sql'),
    'utf8'
  );
  const seed = fs.readFileSync(
    path.join(process.cwd(), 'database', 'seed.sql'),
    'utf8'
  );

  if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath);
  }

  const testDb = new Database(dbPath);
  testDb.pragma('foreign_keys = ON');
  testDb.exec(schema);
  testDb.exec(seed);
  db = testDb;
  return testDb;
}
