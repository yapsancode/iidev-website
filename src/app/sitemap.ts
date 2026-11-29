import { type MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-config";
import { localePath } from "@/lib/locale";

const pages = [
  ["/", 1],
  ["/services", 0.9],
  ["/about", 0.8],
  ["/services/website-audit", 0.8],
  ["/services/web-presence", 0.8],
  ["/services/search-ready", 0.8],
  ["/services/growth-retainer", 0.8],
  ["/services/business-os", 0.8],
  ["/work/sales-system", 0.7],
  ["/concept", 0.6],
  ["/privacy", 0.2],
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap(([path, priority]) => {
    const ms = absoluteUrl(path);
    const en = absoluteUrl(localePath(path, "en"));
    return [ms, en].map(url => ({
      url, priority, lastModified,
      changeFrequency: path === "/privacy" ? "yearly" as const : "monthly" as const,
      alternates: { languages: { ms, en, "x-default": ms } },
    }));
  });
}
