// Suspense dentro del layout del panel: al navegar entre Solicitudes y Mesas el menú
// se mantiene y solo el contenido muestra el indicador mientras se valida la sesión.
export default function PanelLoading() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[50dvh] place-items-center">
      <div className="size-8 animate-spin rounded-full border-2 border-primary-container/20 border-t-primary-container" />
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
