import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import "./site.css";
import { BookingButton } from "@/components/modal/BookingButton";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/site-config";
import { SiteMotion } from "./SiteMotion";
import { LanguageSwitch } from "./LanguageSwitch";
import { localePath, type Locale } from "@/lib/locale";

/** Order within a group of parts that arrive together (see site.css). */
export const order = (i: number) => ({ "--i": i }) as CSSProperties;

/* ------------------------------------------------------------------ Top bar */

const BAR_LINKS = [
  { en: "Work", ms: "Projek", href: "/#work" },
  { en: "Prices", ms: "Harga", href: "/#prices" },
  { en: "Questions", ms: "Soalan", href: "/#faq" },
  { en: "Services", ms: "Servis", href: "/services" },
  { en: "About", ms: "Tentang kami", href: "/about" },
] as const;

type CurrentPage = "/services" | "/about";

export function SkipLink({ locale = "ms" }: { locale?: Locale }) {
  return (
    <a href="#main" className="skip">
      {locale === "ms" ? "Terus ke kandungan" : "Skip to content"}
    </a>
  );
}

export function SiteBar({ current, locale = "ms" }: { current?: CurrentPage; locale?: Locale }) {
  return (
    <nav aria-label={locale === "ms" ? "Menu utama" : "Main"} className="wrap bar">
      <Link href={localePath("/", locale)} className="bar-name">
        {BRAND_NAME}
      </Link>
      <div className="bar-links">
        {BAR_LINKS.map((item) => (
          <Link
            key={item.href}
            href={localePath(item.href, locale)}
            aria-current={item.href === current ? "page" : undefined}
          >
            {item[locale]}
          </Link>
        ))}
      </div>
      <LanguageSwitch locale={locale} />
      <BookingButton className="btn" locale={locale}>{locale === "ms" ? "Book call percuma" : "Book a free call"}</BookingButton>
    </nav>
  );
}

/* ------------------------------------------------------------------- Footer */

/**
 * `children` is the page's own closing invitation (a heading, a line, the
 * button). Pages with nothing to invite to leave it out.
 */
export function SiteFooter({ children, locale = "ms" }: { children?: ReactNode; locale?: Locale }) {
  return (
    <footer className="foot on-dark">
      <div className={`wrap cols foot-top${children ? "" : " is-bare"}`}>
        {children && <div className="foot-invite">{children}</div>}
        <div className="foot-links" data-reveal style={order(2)}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a
            href="https://www.linkedin.com/company/iidevstudio"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <Link href={localePath("/services", locale)}>{locale === "ms" ? "Servis" : "Services"}</Link>
          <Link href={localePath("/concept", locale)}>{locale === "ms" ? "Website konsep" : "Concept sites"}</Link>
          <Link href={localePath("/about", locale)}>{locale === "ms" ? "Tentang kami" : "About"}</Link>
          <Link href={localePath("/privacy", locale)}>{locale === "ms" ? "Privasi" : "Privacy"}</Link>
        </div>
      </div>

      <div className="wrap foot-legal">
        <span>
          © {new Date().getFullYear()} {BRAND_NAME}. IIDEV STUDIO, {locale === "ms" ? "No. SSM" : "SSM Reg."}{" "}
          202603215168 (CA0426006-D)
        </span>
        <span>{locale === "ms" ? "Untuk bisnes servis di seluruh Malaysia" : "Serving service businesses across Malaysia"}</span>
      </div>
      <div className="display foot-name" aria-hidden="true">
        {BRAND_NAME}
      </div>
    </footer>
  );
}

/* --------------------------------------------------------------- Whole page */

interface SitePageProps {
  locale?: Locale;
  /** Marks this page in the top bar. */
  current?: CurrentPage;
  /** The closing invitation, shown at the top of the footer. */
  invite?: ReactNode;
  /** Structured data for search engines. */
  jsonLd?: object;
  children: ReactNode;
}

/** Every public page except the home page: top bar, content, footer. */
export function SitePage({ current, invite, jsonLd, children, locale = "ms" }: SitePageProps) {
  return (
    <div className="site page">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <SkipLink locale={locale} />
      <SiteBar current={current} locale={locale} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale}>{invite}</SiteFooter>
      <SiteMotion />
    </div>
  );
}
