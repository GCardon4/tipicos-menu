// Las páginas se generan al compilar: NEXT_PUBLIC_SITE_URL debe existir en el build
// (en Coolify, marcada como "Build Variable"); si falta, og:image, canonical y sitemap
// apuntan a localhost.
if (!process.env.NEXT_PUBLIC_SITE_URL && process.env.NODE_ENV === "production") {
  console.warn(
    "[seo] NEXT_PUBLIC_SITE_URL no está definida: og:image, canonical y sitemap apuntarán a http://localhost:3000.",
  );
}

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
