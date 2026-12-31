import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// /admin y /mesa se excluyen con noindex, no aquí: si se bloquea el rastreo,
// Google no llega a leer el noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
