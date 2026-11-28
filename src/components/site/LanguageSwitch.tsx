"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore, type MouseEvent } from "react";
import { localePath, type Locale } from "@/lib/locale";

const preferenceKey = "iidev-language";

function watchPreference(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

function prefersEnglish() {
  try { return localStorage.getItem(preferenceKey) === "en"; }
  catch { return false; }
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const page = locale === "en" ? pathname.slice(3) || "/" : pathname;
  const savedEnglish = useSyncExternalStore(watchPreference, prefersEnglish, () => false);
  const returning = pathname === "/" && savedEnglish;

  const remember = (event: MouseEvent<HTMLAnchorElement>, language: Locale) => {
    const link = event.currentTarget;
    link.href = localePath(page, language) + window.location.search + window.location.hash;
    try { localStorage.setItem(preferenceKey, language); } catch { /* Storage is optional. */ }
  };
  return (
    <div className="language-switch" aria-label={locale === "ms" ? "Bahasa" : "Language"} role="group">
      {(["ms", "en"] as const).map(language => (
        <a key={language} href={localePath(page, language)} hrefLang={language} lang={language}
          aria-current={language === locale ? "true" : undefined}
          aria-label={language === "ms" ? "Bahasa Melayu" : undefined}
          onClick={event => remember(event, language)}>
          {language === "ms" ? "BM" : returning ? "Continue in English" : "English"}
        </a>
      ))}
    </div>
  );
}
