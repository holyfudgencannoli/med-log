// src/data/db/migrations.ts
import { SQLiteBindParams, SQLiteDatabase } from "expo-sqlite";
import { safeRun, safeExec } from "./utils";

export type table = {
	name: string
}

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const DATABASE_VERSION = 1;


  
	// await safeExec(db, `DROP TABLE IF EXISTS harvests`)

  const { user_version } = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version"
  );

//   const user_version = 0

  if (user_version >= DATABASE_VERSION) return;

  if (user_version === 0) {
    await safeExec(db, "PRAGMA journal_mode = 'wal';")


// CREATE TABLE IF NOT EXISTS reminder (
// 	id              INTEGER PRIMARY KEY AUTOINCREMENT,
// 	ingestion_id    INTEGER NOT NULL,
// 	scheduled_at    DATETIME NOT NULL,         -- UTC ISO string
// 	provider_id     TEXT,                      -- e.g. "google_calendar"
// 	created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
// 	FOREIGN KEY (ingestion_id) REFERENCES ingestion(id)
// 		ON DELETE CASCADE
// );

    
		await safeExec(db,
      `
			CREATE TABLE IF NOT EXISTS medications (
				id          INTEGER PRIMARY KEY AUTOINCREMENT,
				name        TEXT NOT NULL,
				dosage      REAL NOT NULL,          
				unit        TEXT DEFAULT 'mg', 
				frequency   INTEGER NOT NULL CHECK(frequency BETWEEN 1 AND 4),
				created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
			);
			`
    )

    await safeExec(db, 
      `
			CREATE TABLE IF NOT EXISTS ingestions (
				id              INTEGER PRIMARY KEY AUTOINCREMENT,
				medication_id   INTEGER NOT NULL,
				taken_at        DATETIME NOT NULL,
				status          TEXT CHECK(status IN ('taken','missed','skipped')) DEFAULT 'taken',
				notes           TEXT,
				created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
				FOREIGN KEY (medication_id) REFERENCES medications(id)
					ON DELETE CASCADE
			);
			`
    )

    await safeExec(db, "PRAGMA foreign_keys = ON;");

    await safeExec(db, `PRAGMA user_version = ${DATABASE_VERSION}`);

    const tables: table[] = await db.getAllAsync(
      `SELECT name FROM sqlite_master WHERE type='table';`
    );

    console.log("Tables in DB:", tables.map(t => t.name));

  }
  
  

	// new tables here for immediate run; then move inside conditional
      
}
