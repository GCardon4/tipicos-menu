import { MenuView } from "@/components/MenuView";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getDictionary, getLocale } from "@/lib/i18n/dictionary";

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
