import { localizedMetadata, localePath, type Locale } from "@/lib/locale";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingButton } from "@/components/modal/BookingButton";
import { StageVideo } from "@/components/home/StageVideo";
import { SitePage, order } from "@/components/site/chrome";
import { getConcepts } from "@/lib/concepts";
import { ORGANIZATION_ID, absoluteUrl } from "@/lib/site-config";

export const conceptMetadata = (locale: Locale): Metadata => localizedMetadata({
  title: locale === "ms" ? "Website konsep untuk bisnes rekaan kami" : "Concept Sites — Websites for Businesses We Made Up",
  description:
    locale === "ms" ? "Tengok website yang kami reka untuk klinik gigi, gerai teh tarik dan jenama pisau dapur." : "Concept websites by IIDev Studio for invented Malaysian businesses: an evening dental clinic, a teh tarik stall and a kitchen knife brand. None of them is a client.",
  alternates: { canonical: "/concept" },
  openGraph: {
    title: locale === "ms" ? "Website konsep IIDev Studio" : "Concept sites by IIDev Studio",
    description:
      locale === "ms" ? "Tiga contoh website untuk bisnes rekaan kami." : "Websites we designed for invented Malaysian businesses, to show what a site for your kind of business can put first.",
    url: "/concept",
    type: "website",
    images: ["/opengraph-image"],
  },
}, "/concept", locale);

export function ConceptContent({ locale }: { locale: Locale }) {
  const ms = locale === "ms";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl(localePath("/concept#webpage", locale)),
        url: absoluteUrl(localePath("/concept", locale)),
        name: ms ? "Website konsep IIDev Studio" : "Concept sites by IIDev Studio",
        description:
          ms ? "Website untuk tiga bisnes rekaan kami." : "Websites IIDev Studio designed for invented Malaysian businesses. None of them is a client.",
        isPartOf: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ms ? "Utama" : "Home", item: absoluteUrl(localePath("/", locale)) },
          { "@type": "ListItem", position: 2, name: ms ? "Website konsep" : "Concept sites", item: absoluteUrl(localePath("/concept", locale)) },
        ],
      },
    ],
  };

  return (
    <SitePage locale={locale}
      jsonLd={jsonLd}
      invite={
        <>
          <h2 className="display" data-reveal>
            {ms ? "Nak website untuk bisnes anda?" : "Want one for your business?"}
          </h2>
          <p data-reveal style={order(1)}>
            {ms ? "Jom sembang 15 minit. Cerita sikit pasal customer anda dan apa yang mereka cari dulu. Dari situ kami boleh reka website ikut keperluan bisnes anda." : "Book a free 15-minute call. We'll talk about your customers and what they look for first. Your site is designed for your business, not copied from a concept."}
          </p>
          <BookingButton className="btn" locale={locale}>{ms ? "Book call percuma" : "Book a Free Call"}</BookingButton>
          <p className="foot-aside">
            <Link href={localePath("/services", locale)} className="link link-line">
              {ms ? "Tengok servis dan harga →" : "See our services and prices →"}
            </Link>
          </p>
        </>
      }
    >
      <header className="wrap page-head">
        <div>
          <p className="page-kicker">{ms ? "Rekaan kami" : "Our own designs"}</p>
          <h1 className="display page-title">{ms ? "Website konsep" : "Concept sites"}</h1>
        </div>
        <div className="page-foot">
          <div className="page-lead">
            <p>
              {ms ? "Kami reka satu website penuh untuk setiap bisnes rekaan ni. Cuba tengok apa yang customer nampak dulu bila buka website — harga, waktu buka, atau butang untuk terus booking dan order dekat WhatsApp." : "Each concept is a full website we designed for a business that does not exist. None of them is a client. They show what a site for your kind of business can put first: prices, opening hours, and one easy way to book or order on WhatsApp."}
            </p>
            <p>{ms ? "Cuba buka dekat telefon, macam customer anda sendiri." : "They work best on a phone. Open one there, the way your customers would."}</p>
          </div>
        </div>
      </header>

      <section aria-label={ms ? "Website konsep" : "Concept sites"} className="wrap concepts">
        {getConcepts(locale).map((concept) => {
          const [main] = concept.links;
          return (
            <article key={concept.name} className="concept">
              <Link
                href={main.href}
                className="concept-visual"
                aria-label={`${main.label}: ${concept.name}`}
                data-reveal
              >
                <span className="concept-shot">
                  <Image
                    src={concept.shot}
                    width={500}
                    height={1000}
                    sizes="(max-width: 899px) 46vw, 22vw"
                    alt={concept.alt}
                  />
                  {concept.video && <StageVideo src={concept.video} />}
                </span>
              </Link>

              <div className="concept-text" data-reveal style={order(1)}>
                <p className="concept-trade">{concept.trade}</p>
                <h2 className="display concept-name">{concept.name}</h2>
                <p>{concept.text}</p>
                <p className="concept-links">
                  {concept.links.map((link) => (
                    <Link key={link.href} href={link.href} hrefLang={link.lang} className="link">
                      {link.label}
                    </Link>
                  ))}
                </p>
              </div>
            </article>
          );
        })}
      </section>
    </SitePage>
  );
}
