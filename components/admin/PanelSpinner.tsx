/** Indicador de carga del contenido del panel (fallback de Suspense en cada página). */
export function PanelSpinner() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[50dvh] place-items-center">
      <div className="size-8 animate-spin rounded-full border-2 border-primary-container/20 border-t-primary-container" />
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
