import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteUrl).href;
  const languages = Object.fromEntries(locales.map((l) => [l, url(`/${l}`)]));
  return locales.map((locale) => ({
    url: url(`/${locale}`),
    alternates: { languages: { ...languages, "x-default": url("/") } },
  }));
}
