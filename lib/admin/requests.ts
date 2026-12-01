import type { ServiceType } from "@/lib/service";

export interface PendingRequest {
  id: string;
  type: ServiceType;
  created_at: string;
  table: { name: string };
}

/** Columnas + relación para consultar solicitudes pendientes con su mesa. */
export const PENDING_SELECT = "id,type,created_at,tables(name)";

type Row = {
  id: string;
  type: ServiceType;
  created_at: string;
  tables: { name: string } | { name: string }[] | null;
};

export function toPendingRequests(rows: unknown): PendingRequest[] {
  return ((rows ?? []) as Row[]).flatMap((row) => {
    const table = Array.isArray(row.tables) ? row.tables[0] : row.tables;
    return table
      ? [{ id: row.id, type: row.type, created_at: row.created_at, table }]
      : [];
  });
}
