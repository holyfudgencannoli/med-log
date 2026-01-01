import { SQLiteDatabase } from "expo-sqlite";

export type MedType = {
  id: number;
  name: string,
  dosage: number,          
  unit: string, 
  frequency: number,
  created_at: string
}

export type CreateMedParams = {
  name: string,
  dosage: number,          
  unit: string, 
  frequency: number,
  created_at: string
}



export type UpdateMedParams = {
  name?: string,
  dosage?: number,          
  unit?: string, 
  frequency?: number,
  created_at?: string
}