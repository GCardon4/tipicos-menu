import { Suspense } from "react";
import { LiveRequests } from "@/components/admin/LiveRequests";
import { PanelSpinner } from "@/components/admin/PanelSpinner";
import { requireAdmin } from "@/lib/admin/auth";
import { PENDING_SELECT, toPendingRequests } from "@/lib/admin/requests";

// Suspense dentro de la página: al navegar entre páginas del panel el layout se mantiene
// y este límite (nuevo en cada navegación) muestra el indicador mientras se valida la sesión.
export default function DashboardPage() {
  return (
    <Suspense fallback={<PanelSpinner />}>
      <Requests />
    </Suspense>
  );
}

async function Requests() {
  const supabase = await requireAdmin();
  const { data } = await supabase
    .from("service_requests")
    .select(PENDING_SELECT)
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  return <LiveRequests initial={toPendingRequests(data)} />;
}
