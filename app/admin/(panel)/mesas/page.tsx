import Image from "next/image";
import { Suspense } from "react";
import { PanelSpinner } from "@/components/admin/PanelSpinner";
import { headers } from "next/headers";
import QRCode from "qrcode";
import {
  DeleteTableButton,
  EditTableForm,
  NewTableForm,
  PrintButton,
  RegenerateCodeButton,
} from "@/components/admin/TableControls";
import { requireAdmin } from "@/lib/admin/auth";
import { setTableActive } from "./actions";

interface Table {
  id: number;
  name: string;
  code: string;
  active: boolean;
}

async function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/** "Terraza 1" -> "terraza-1" (nombre del archivo del QR). */
const slug = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "mesa";

async function qrDataUrl(url: string) {
  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#1c432f", light: "#ffffff" },
  });
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Suspense dentro de la página: un límite nuevo en cada navegación entre páginas del panel.
export default function TablesPage() {
  return (
    <Suspense fallback={<PanelSpinner />}>
      <Tables />
    </Suspense>
  );
}

async function Tables() {
  const supabase = await requireAdmin();
  const [{ data }, base] = await Promise.all([
    supabase.from("tables").select("id,name,code,active"),
    siteUrl(),
  ]);

  // Orden natural: "Mesa 2" antes que "Mesa 10".
  const tables = ((data ?? []) as Table[]).toSorted((a, b) =>
    a.name.localeCompare(b.name, "es", { numeric: true, sensitivity: "base" }),
  );
  // Sugerencia para la siguiente mesa: el primer "Mesa N" libre.
  const taken = new Set(tables.map((t) => t.name.toLowerCase()));
  let n = tables.length + 1;
  while (taken.has(`mesa ${n}`)) n++;
  const suggestedName = `Mesa ${n}`;
  // El enlace no lleva idioma: el proxy elige el del navegador del cliente.
  const cards = await Promise.all(
    tables.map(async (t) => {
      const url = `${base}/mesa/${t.code}`;
      return { ...t, url, qr: await qrDataUrl(url) };
    }),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <h1 className="font-serif text-3xl font-semibold text-primary">Mesas</h1>
        {cards.length > 0 && <PrintButton />}
      </div>

      <div className="mt-6 rounded-lg bg-surface-container-lowest p-4 shadow-[0_2px_16px_rgba(28,67,47,0.06)] print:hidden">
        <NewTableForm suggestedName={suggestedName} />
      </div>

      {cards.length === 0 ? (
        <p className="mt-8 text-center text-on-surface-variant print:hidden">
          Aún no hay mesas. Crea la primera para generar su QR.
        </p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2">
          {cards.map((t) => {
            const { name } = t;
            return (
              <li
                key={t.id}
                className={`break-inside-avoid rounded-lg bg-surface-container-lowest p-4 shadow-[0_2px_16px_rgba(28,67,47,0.06)] ${
                  t.active ? "" : "opacity-60 print:hidden"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-serif text-2xl font-semibold text-primary">{name}</h2>
                  {!t.active && (
                    <span className="rounded-full bg-error-container px-2 py-0.5 text-xs font-semibold text-error">
                      Inactiva
                    </span>
                  )}
                </div>
                <Image
                  src={t.qr}
                  alt={`Código QR de ${name}`}
                  width={200}
                  height={200}
                  unoptimized
                  className="mx-auto my-3 size-48"
                />
                <a
                  href={t.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block truncate text-center text-xs text-on-surface-variant underline"
                >
                  {t.url}
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-1 print:hidden">
                  <a
                    href={t.qr}
                    download={`qr-${slug(name)}.svg`}
                    className="flex h-9 items-center rounded-lg px-3 text-sm font-semibold text-primary-container hover:bg-surface-container"
                  >
                    Descargar QR
                  </a>
                  <RegenerateCodeButton id={t.id} name={name} />
                  <form action={setTableActive.bind(null, t.id, !t.active)}>
                    <button
                      type="submit"
                      className="h-9 rounded-lg px-3 text-sm font-semibold text-primary-container hover:bg-surface-container"
                    >
                      {t.active ? "Desactivar" : "Activar"}
                    </button>
                  </form>
                  <div className="ml-auto">
                    <DeleteTableButton id={t.id} name={name} />
                  </div>
                </div>
                {/* key: al guardar, el formulario se reinicia con los valores nuevos. */}
                <EditTableForm key={name} table={t} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
