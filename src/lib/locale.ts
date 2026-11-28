import type { Metadata } from "next";

export type Locale = "ms" | "en";

/** Pass the unprefixed path of a marketing page. Keep its search and fragment. */
export function localePath(path: string, locale: Locale): string {
  if (locale === "ms") return path;
  if (path === "/" || path.startsWith("/#") || path.startsWith("/?")) return "/en" + path.slice(1);
  return "/en" + path;
}

export function localizedMetadata(metadata: Metadata, path: string, locale: Locale): Metadata {
  const url = localePath(path, locale);
  const title = metadata.openGraph?.title ?? metadata.title ?? undefined;
  const description = metadata.openGraph?.description ?? metadata.description ?? undefined;
  return {
    ...metadata,
    alternates: {
      canonical: url,
      languages: { ms: path, en: localePath(path, "en"), "x-default": path },
    },
    openGraph: {
      type: "website",
      siteName: "IIDev Studio",
      title, description, url,
      locale: locale === "ms" ? "ms_MY" : "en_MY",
      alternateLocale: locale === "ms" ? "en_MY" : "ms_MY",
      images: [localePath("/opengraph-image", locale)],
    },
    twitter: { card: "summary_large_image", title, description, images: [localePath("/opengraph-image", locale)] },
  };
}
