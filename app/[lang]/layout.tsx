import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import { jakarta, newsreader } from "@/lib/fonts";
import { locales } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/dictionary";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Necesario para que las URLs absolutas de og:image funcionen al compartir.
// Las páginas se generan al compilar: NEXT_PUBLIC_SITE_URL debe existir en el build
// (en Coolify, marcada como "Build Variable"); si falta, WhatsApp recibe una URL localhost.
if (!process.env.NEXT_PUBLIC_SITE_URL && process.env.NODE_ENV === "production") {
  console.warn(
    "[og] NEXT_PUBLIC_SITE_URL no está definida: la imagen al compartir apuntará a http://localhost:3000.",
  );
}
const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");

const GTM_ID = "GTM-W2QKXP7P";

const ogLocale ={ es: "es_CO", en: "en_US", fr: "fr_FR" } as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const title = `${dict.brand} · ${dict.tagline}`;
  return {
    metadataBase,
    title,
    description: dict.metaDescription,
    openGraph: {
      type: "website",
      siteName: dict.brand,
      title,
      description: dict.metaDescription,
      locale: ogLocale[locale],
    },
    twitter: { card: "summary_large_image", title, description: dict.metaDescription },
    icons: { icon: { url: "/logotipo.svg", type: "image/svg+xml" } },
  };
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'google-site-verification',
  description:
    'google-site-verification',
  verification: {
    google: '7BeYlOv9kme1OKvHIoId7P_az3bhauzLmmxJmO1O524',
  },
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${newsreader.variable} ${jakarta.variable}`}>
      {/* Solo en la carta pública: el panel /admin tiene su propio layout y no se mide. */}
      <GoogleTagManager gtmId={GTM_ID} />
      <body className="min-h-dvh bg-surface font-sans text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
