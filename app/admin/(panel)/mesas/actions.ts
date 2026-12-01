"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

export type TableFormState = { error?: string; ok?: boolean } | undefined;

/** Nombre de la mesa: 1–40 caracteres, espacios normalizados. */
function readName(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim().replace(/\s+/g, " ");
  return name.length >= 1 && name.length <= 40 ? name : null;
}

function errorMessage(code: string | undefined, name: string, fallback: string) {
  return code === "23505" ? `Ya existe una mesa llamada "${name}".` : fallback;
}

export async function createTable(
  _prev: TableFormState,
  formData: FormData,
): Promise<TableFormState> {
  const supabase = await requireAdmin();
  const name = readName(formData);
  if (!name) return { error: "Escribe un nombre de 1 a 40 caracteres." };

  const { error } = await supabase.from("tables").insert({ name });
  if (error) return { error: errorMessage(error.code, name, "No se pudo crear la mesa.") };

  revalidatePath("/admin/mesas");
  return { ok: true };
}

export async function updateTable(
  id: number,
  _prev: TableFormState,
  formData: FormData,
): Promise<TableFormState> {
  const supabase = await requireAdmin();
  const name = readName(formData);
  if (!name) return { error: "Escribe un nombre de 1 a 40 caracteres." };

  const { error } = await supabase.from("tables").update({ name }).eq("id", id);
  if (error) return { error: errorMessage(error.code, name, "No se pudo guardar la mesa.") };

  revalidatePath("/admin/mesas");
  return { ok: true };
}

/** Nuevo código secreto: el QR anterior deja de funcionar (útil si se perdió o se abusa de él). */
export async function regenerateTableCode(id: number) {
  const supabase = await requireAdmin();
  const code = crypto.randomUUID().replaceAll("-", "").slice(0, 10);
  await supabase.from("tables").update({ code }).eq("id", id);
  revalidatePath("/admin/mesas");
}

export async function setTableActive(id: number, active: boolean) {
  const supabase = await requireAdmin();
  await supabase.from("tables").update({ active }).eq("id", id);
  revalidatePath("/admin/mesas");
}

export async function deleteTable(id: number) {
  const supabase = await requireAdmin();
  await supabase.from("tables").delete().eq("id", id);
  revalidatePath("/admin/mesas");
}
