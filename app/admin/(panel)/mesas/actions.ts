"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

export type TableFormState = { error?: string; ok?: boolean } | undefined;

export async function createTable(
  _prev: TableFormState,
  formData: FormData,
): Promise<TableFormState> {
  const supabase = await requireAdmin();
  const number = Number(formData.get("number"));
  const label = String(formData.get("label") ?? "").trim().slice(0, 40);

  if (!Number.isInteger(number) || number < 1 || number > 9999) {
    return { error: "El número de mesa debe ser un entero entre 1 y 9999." };
  }

  const { error } = await supabase
    .from("restaurant_tables")
    .insert({ number, label: label || null });

  if (error) {
    return {
      error: error.code === "23505" ? `La mesa ${number} ya existe.` : "No se pudo crear la mesa.",
    };
  }

  revalidatePath("/admin/mesas");
  return { ok: true };
}

export async function updateTable(
  id: string,
  _prev: TableFormState,
  formData: FormData,
): Promise<TableFormState> {
  const supabase = await requireAdmin();
  const number = Number(formData.get("number"));
  const label = String(formData.get("label") ?? "").trim().slice(0, 40);

  if (!Number.isInteger(number) || number < 1 || number > 9999) {
    return { error: "El número de mesa debe ser un entero entre 1 y 9999." };
  }

  const { error } = await supabase
    .from("restaurant_tables")
    .update({ number, label: label || null })
    .eq("id", id);

  if (error) {
    return {
      error: error.code === "23505" ? `La mesa ${number} ya existe.` : "No se pudo guardar la mesa.",
    };
  }

  revalidatePath("/admin/mesas");
  return { ok: true };
}

/** Nuevo código secreto: el QR anterior deja de funcionar (útil si se perdió o se abusa de él). */
export async function regenerateTableCode(id: string) {
  const supabase = await requireAdmin();
  const code = crypto.randomUUID().replaceAll("-", "").slice(0, 10);
  await supabase.from("restaurant_tables").update({ code }).eq("id", id);
  revalidatePath("/admin/mesas");
}

export async function setTableActive(id: string, active: boolean) {
  const supabase = await requireAdmin();
  await supabase.from("restaurant_tables").update({ active }).eq("id", id);
  revalidatePath("/admin/mesas");
}

export async function deleteTable(id: string) {
  const supabase = await requireAdmin();
  await supabase.from("restaurant_tables").delete().eq("id", id);
  revalidatePath("/admin/mesas");
}
