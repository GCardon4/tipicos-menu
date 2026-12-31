import type { Metadata } from "next";
import { MenuView } from "@/components/MenuView";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { locales } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/dictionary";

// Aquí y no en el layout: si no, /mesa/<codigo> heredaría el canonical de la carta.
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": "/",
      },
    },
  };
}

export default async function MenuPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return (
    <>
      <MenuView locale={locale} dict={dict} />
      <WhatsAppButton label={dict.whatsapp.label} message={dict.whatsapp.message} />
    </>
  );
}
