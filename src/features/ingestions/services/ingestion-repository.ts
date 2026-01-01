
import { SQLiteDatabase } from "expo-sqlite";
import { safeExec, safeRun, safeSelect, safeSelectOne, safeSelectAll } from "@db/utils";
import { CreateIngestionParams, IngestionType, UpdateIngestionParams } from "../types";

export async function create(db: SQLiteDatabase, params: CreateIngestionParams): Promise<number> {
  const result = await safeRun(db,
    "INSERT INTO ingestions (medication_id, taken_at, status, notes, created_at) VALUES (?, ?, ?, ?, ?)",
    {...params}
  );

  return result.lastInsertRowId;
}

export async function readAll(db: SQLiteDatabase): Promise<IngestionType[]> {
  return await safeSelectAll<IngestionType>(db, "SELECT * FROM ingestions ORDER BY id ASC");
}

export async function getById(
  db: SQLiteDatabase,
  id: number
) {
  return await safeSelectOne<IngestionType>(db, "SELECT * FROM ingestions WHERE id = ?", [id]);
}

// export async function getAllByType(
//   db: SQLiteDatabase,
//   type: string
// ) {
//   return await safeSelectAll<IngestionType>(db, "SELECT * FROM ingestions WHERE type = ?", [type]);
// }

export async function getByName(
  db: SQLiteDatabase,
  name: string
): Promise<IngestionType> {
  return await safeSelectOne<IngestionType>(db, "SELECT * FROM ingestions WHERE name = ?", [name]);
}


export async function update(
  db: SQLiteDatabase, 
  data: {
    id: number; 
    params: UpdateIngestionParams 
  }) {
  const { id, ...params } = data;

  const setClauses: string[] = [];
  const values: any[] = [];

  for (const key in params) {
    if (params[key] !== undefined) {
      setClauses.push(`${key} = ?`);
      values.push(params[key]);
    }
  }

  if (setClauses.length === 0) return 0; // nothing to update

  values.push(id); // for WHERE clause
  const query = `UPDATE ingestions SET ${setClauses.join(', ')} WHERE id = ?`;

  const result = await safeRun(db, query, values);
  return result.changes;
}


export async function destroy(db: SQLiteDatabase, id: number) {
  const result = await safeRun(
    db,
    "DELETE FROM ingestions WHERE id = ?",
    [id]
  );

  return result.changes; // rows deleted
}

export async function exists(db: SQLiteDatabase, id: number): Promise<boolean> {
  const row = await safeSelectOne<{ count: number }>(
    db,
    "SELECT COUNT(*) as count FROM ingestions WHERE id = ?",
    [id]
  );

  return row?.count === 1;
}

