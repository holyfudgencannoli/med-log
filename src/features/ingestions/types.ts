export type IngestionType = {
  id: number,
  medication_id: number,
  taken_at: string,
  status: string,
  notes: string,
  created_at: string,
}

export type CreateIngestionParams = {
  medication_id: number,
  taken_at: string,
  status: string,
  notes: string,
  created_at: string,
}

export type UpdateIngestionParams = {
  medication_id?: number,
  taken_at?: string,
  status?: string,
  notes?: string,
  created_at?: string,
}