import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Imagen que se ve al compartir el enlace (WhatsApp, Telegram, Facebook…): el logotipo,
// grande y centrado para que no se corte cuando WhatsApp la recorta a miniatura cuadrada.
// WhatsApp no admite SVG, por eso se genera un PNG de 1200×630 en el servidor.
export const alt = "La Casa de los Típicos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Proporción del logotipo.svg (viewBox 1831.8 × 1593.9).
const LOGO_HEIGHT = 540;
const LOGO_WIDTH = Math.round((LOGO_HEIGHT * 1831.8) / 1593.9);

export default async function OpengraphImage() {
  const svg = await readFile(path.join(process.cwd(), "public", "logotipo.svg"));
  const logo = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff9ee",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
      </div>
    ),
    size,
  );
}
