import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { isAdminUser } from "./is-admin";

/**
 * Guarda de acceso: el proxy es solo una primera barrera optimista,
 * esta verificación es la definitiva (y RLS en la base de datos la tercera).
 */
export async function requireAdmin() {
  // Supabase lee Date.now() para validar la expiración del token: eso solo puede ocurrir
  // con la petición real, no en el prerender/prefetch de runtime (cookies() no basta).
  await connection();
  const supabase = createClient(await cookies());
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims || !(await isAdminUser(supabase))) redirect("/admin/login");
  return supabase;
}
