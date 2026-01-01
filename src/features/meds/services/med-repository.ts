
import { SQLiteDatabase } from "expo-sqlite";
import { safeExec, safeRun, safeSelect, safeSelectOne, safeSelectAll } from "@db/utils";
import { CreateMedParams, MedType, UpdateMedParams } from "../types";

export async function create(db: SQLiteDatabase, params: CreateMedParams): Promise<number> {
  const result = await safeRun(db,
    "INSERT INTO medications (name, dosage, unit, frequency, created_at) VALUES (?, ?, ?, ?, ?)",
    {...params}
  );

  return result.lastInsertRowId;
}

export async function readAll(db: SQLiteDatabase): Promise<MedType[]> {
  return await safeSelectAll<MedType>(db, "SELECT * FROM medications ORDER BY id ASC");
}

export async function getById(
  db: SQLiteDatabase,
  id: number
) {
  return await safeSelectOne<MedType>(db, "SELECT * FROM medications WHERE id = ?", [id]);
}

// export async function getAllByType(
//   db: SQLiteDatabase,
//   type: string
// ) {
//   return await safeSelectAll<MedType>(db, "SELECT * FROM medications WHERE type = ?", [type]);
// }

export async function getByName(
  db: SQLiteDatabase,
  name: string
): Promise<MedType> {
  return await safeSelectOne<MedType>(db, "SELECT * FROM medications WHERE name = ?", [name]);
}


export async function update(
  db: SQLiteDatabase, 
  data: {
    id: number; 
    params: UpdateMedParams 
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
  const query = `UPDATE medications SET ${setClauses.join(', ')} WHERE id = ?`;

  const result = await safeRun(db, query, values);
  return result.changes;
}


export async function destroy(db: SQLiteDatabase, id: number) {
  const result = await safeRun(
    db,
    "DELETE FROM medications WHERE id = ?",
    [id]
  );

  return result.changes; // rows deleted
}

export async function exists(db: SQLiteDatabase, id: number): Promise<boolean> {
  const row = await safeSelectOne<{ count: number }>(
    db,
    "SELECT COUNT(*) as count FROM medications WHERE id = ?",
    [id]
  );

  return row?.count === 1;
}

