import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SitePage, order } from "@/components/site/chrome";
import { BookingButton } from "@/components/modal/BookingButton";
import { ServiceMorph } from "@/components/ui/ServiceMorph";
import { absoluteUrl, ORGANIZATION_ID } from "@/lib/site-config";
import { localePath, localizedMetadata, type Locale } from "@/lib/locale";
import { packages, type PackageSlug } from "./package-copy";

export function serviceMetadata(slug: PackageSlug, locale: Locale) {
  const { name, [locale]: copy } = packages[slug];
  return localizedMetadata({
    title: copy.title,
    description: copy.description,
    openGraph: {
      title: `${name} | IIDev Studio`,
      description: copy.social ?? copy.description,
      type: "website",
      images: ["/opengraph-image"],
    },
  }, `/services/${slug}`, locale);
}

export function ServiceContent({ slug, locale }: { slug: PackageSlug; locale: Locale }) {
  const { name, startingPrice, [locale]: copy } = packages[slug];
  const ms = locale === "ms";
  const servicePath = localePath("/services", locale);
  const url = absoluteUrl(`${servicePath}/${slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name,
        serviceType: copy.type,
        description: copy.schema ?? copy.description,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "Malaysia" },
        offers: { "@type": "Offer", priceCurrency: "MYR", price: startingPrice, url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ms ? "Utama" : "Home", item: absoluteUrl(localePath("/", locale)) },
          { "@type": "ListItem", position: 2, name: ms ? "Servis" : "Services", item: absoluteUrl(servicePath) },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };

  return (
    <SitePage locale={locale} current="/services" jsonLd={jsonLd} invite={
      <>
        <p>{copy.invite}</p>
        <BookingButton locale={locale} service={name} className="btn">{copy.cta}</BookingButton>
      </>
    }>
      <header className="wrap page-head">
        <div>
          <Link href={servicePath} className="link-line page-back">
            <ArrowLeft aria-hidden="true" />
            {ms ? "Semua servis" : "All services"}
          </Link>
          <h1 className="display page-title">
            <ServiceMorph slug={slug} part="title">
              <span className="inline-block">
                {slug === "search-ready" ? <>Search-Ready <br />Website</> : name}
              </span>
            </ServiceMorph>
          </h1>
          <ServiceMorph slug={slug} part="price">
            <p className="display figure page-price">{copy.price}</p>
          </ServiceMorph>
        </div>
        <div className="page-foot">
          <p className="page-lead">{copy.intro}</p>
          <div className="page-action">
            <BookingButton locale={locale} service={name} className="btn">{copy.cta}</BookingButton>
          </div>
        </div>
      </header>
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>{ms ? "Apa yang anda dapat" : "What you get"}</h2>
        </div>
        <ul className="part-body points">
          {copy.outcomes.map((item, index) => (
            <li key={item} data-reveal style={order(index)}>{item}</li>
          ))}
        </ul>
      </section>
      {copy.benefit && (
        <section className="wrap cols band on-accent">
          <h2 className="display" data-reveal>{copy.benefitTitle}</h2>
          <p data-reveal style={order(1)}>{copy.benefit}</p>
        </section>
      )}
      <section className="wrap cols band">
        <h2 className="display" data-reveal>{ms ? "Sesuai untuk siapa?" : "This is the right fit if:"}</h2>
        <p data-reveal style={order(1)}>{copy.fit}</p>
      </section>
    </SitePage>
  );
}
