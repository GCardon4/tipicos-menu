import Image from "next/image";

/** Número de reservas (Colombia, +57). */
const WHATSAPP_NUMBER = "573218277347";

/**
 * Botón flotante para reservar por WhatsApp. Solo en la carta principal:
 * en /mesa/<codigo> el cliente ya está en el restaurante y usa la barra de servicio.
 */
export function WhatsAppButton({ label, message }: { label: string; message: string }) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-surface-container-lowest shadow-[0_4px_16px_rgba(2,45,26,0.2)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:right-6 md:bottom-6"
    >
      <Image src="/whatsapp.svg" alt="" width={36} height={36} className="size-9" />
    </a>
  );
}
