import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * ¿El usuario de la sesión es admin? Lo decide la función is_admin() de la base de datos
 * (profiles.role_id → roles.name = 'admin'), la misma que usan las políticas RLS.
 */
export async function isAdminUser(supabase: SupabaseClient): Promise<boolean> {
  const { data, error } = await supabase.rpc("is_admin");
  return !error && data === true;
}
