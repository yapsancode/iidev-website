import { localePath, localizedMetadata, type Locale } from "@/lib/locale";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { BookingButton } from "@/components/modal/BookingButton";
import { SitePage, order } from "@/components/site/chrome";
import { BusinessOsDemo } from "@/components/ui/BusinessOsDemo";
import { ServiceMorph } from "@/components/ui/ServiceMorph";
import { ORGANIZATION_ID, absoluteUrl } from "@/lib/site-config";

const enMetadata = {
  title: "Business OS — A Custom System to Run Your Business (RM 10k onwards)",
  description:
    "A custom-built system scoped to your exact business — customer and sales tracking, invoicing, inventory, and bookings, all in one place. Built local, launched fast. From RM 10,000.",
  alternates: { canonical: "/services/business-os" },
  openGraph: {
    title: "Business OS | IIDev Studio",
    description:
      "A custom system built around how your business actually works — customers, invoicing, inventory, and bookings, all in one place.",
    url: "/services/business-os",
    type: "website" as const,
    images: ["/opengraph-image"],
  },
};

const msDescription = "Sistem khas untuk urus customer, sales, invois, stok dan booking. Pilih modul ikut apa yang team anda perlukan. Dari RM10,000.";
export function serviceMetadata(locale: Locale) {
  const metadata = locale === "en" ? enMetadata : {
    title: "Business OS — sistem ikut cara bisnes anda bekerja (dari RM10,000)",
    description: msDescription,
    openGraph: { ...enMetadata.openGraph, description: msDescription },
  };
  return localizedMetadata(metadata, "/services/business-os", locale);
}

const CORE_PRICE = "RM 6,000";
const DEMO_URL = "";
const moduleOptions = [
  {
    title: {
      en: "Customer & Sales (CRM)",
      ms: "Customer dan sales (CRM)"
    },
    desc: {
      en: "Every customer, lead, and deal in one place — so nothing falls through the cracks.",
      ms: "Simpan detail customer, lead dan deal dalam satu tempat supaya senang nak follow up."
    },
    price: {
      en: "from RM 5,000",
      ms: "dari RM5,000"
    },
    comingSoon: false
  },
  {
    title: {
      en: "Invoicing & Quotations",
      ms: "Invois dan quotation"
    },
    desc: {
      en: "Send professional invoices and quotes in seconds. See what's paid, what's overdue.",
      ms: "Buat dan hantar invois atau quotation. Terus nampak siapa dah bayar dan mana yang overdue."
    },
    price: {
      en: "from RM 4,000",
      ms: "dari RM4,000"
    },
    tag: {
      en: "Good first step",
      ms: "Sesuai untuk mula"
    },
    comingSoon: false
  },
  {
    title: {
      en: "Inventory & Stock",
      ms: "Inventori dan stok"
    },
    desc: {
      en: "Real-time stock levels and low-stock alerts. No more guessing what's on the shelf.",
      ms: "Check baki stok semasa dan dapat alert bila barang dah nak habis."
    },
    price: {
      en: "from RM 5,000",
      ms: "dari RM5,000"
    },
    comingSoon: false
  },
  {
    title: {
      en: "Bookings & Appointments",
      ms: "Booking dan appointment"
    },
    desc: {
      en: "Let customers book online and keep your schedule organised automatically.",
      ms: "Customer boleh booking online dan jadual staff terus dikemas kini."
    },
    price: {
      en: "from RM 4,000",
      ms: "dari RM4,000"
    },
    comingSoon: false
  },
  {
    title: {
      en: "Dashboard & Reports",
      ms: "Dashboard dan report"
    },
    desc: {
      en: "See how the business is doing at a glance — sales, cash flow, what needs attention.",
      ms: "Tengok sales, aliran tunai dan apa yang team perlu urus dulu."
    },
    price: {
      en: "from RM 4,000",
      ms: "dari RM4,000"
    },
    comingSoon: false
  },
  {
    title: {
      en: "MyInvois e-Invoicing",
      ms: "e-Invois MyInvois"
    },
    desc: {
      en: "LHDN e-invoices sent straight from your system — no typing the same invoice twice.",
      ms: "Modul yang kami rancang untuk hantar e-Invois ke LHDN terus dari sistem anda."
    },
    price: {
      en: "Not available yet",
      ms: "Belum tersedia"
    },
    tag: {
      en: "Coming soon",
      ms: "Akan datang"
    },
    comingSoon: true
  }
];

const pageCopy = {
  ms: {
    invite: "Cerita macam mana team anda urus kerja sekarang. Kita tengok bahagian mana yang perlukan sistem sendiri dan macam mana nak mula.",
    book: "Book call percuma",
    back: "Semua servis",
    price: "Sekali bayar · Dari RM10,000",
    lead: "Nama customer ada dalam WhatsApp, baki stok dalam Excel, invois pula kena check satu-satu. Bila makin sibuk, ada benda mula terlepas. Kita boleh susun semua tu dalam sistem yang ikut cara team anda bekerja.",
    modulesTitle: "Apa yang kami boleh bina",
    modulesIntro: "Pilih satu atau dua bahagian yang paling makan masa dulu. Kami bina modul ikut cara team buat kerja. Bila anda perlukan fungsi lain, baru tambah.",
    coreNote: "Termasuk dalam setiap projek",
    coreTitle: "Sistem asas",
    coreText: "Termasuk login yang selamat, akaun staff dengan akses ikut tugas masing-masing, setup dan sesi handover untuk team. Sistem asas ni cuma bayar sekali walaupun anda tambah modul lagi.",
    terms: "Harga mula dari RM10,000 untuk sistem asas dan satu modul. Bila tambah modul, anda cuma bayar harga modul tu. Kita akan confirm skop dan harga penuh dalam call sebelum mula membina.",
    upkeep: "Lepas sistem dah live, hosting dan maintenance dicaj berasingan,",
    upkeepEnd: ". Kami confirm jumlah sebenar dalam quotation.",
    startSmall: "Pilih bahagian yang paling selalu menyusahkan team dulu. Kita pastikan bahagian tu berjalan elok sebelum tambah yang lain.",
    demoTitle: "Cuba sendiri",
    demoIntro: "Pilih jenis bisnes dan cuba satu tindakan dekat demo ni. Bila anda rekod bayaran atau jual satu barang, tengok macam mana nombor kat skrin lain ikut berubah.",
    demoNote: "Demo ni guna data rekaan. Sistem sebenar nanti ikut cara bisnes anda buat kerja.",
    demoOpen: "Buka demo penuh",
    coming: "Demo penuh akan datang",
    fitTitle: "Sesuai untuk siapa?",
    fit: "Kalau team masih kena copy detail berulang kali antara WhatsApp dan Excel, kita boleh mudahkan kerja tu. Sistem dibina dekat Malaysia, dan anda boleh terus call orang yang buat bila perlukan bantuan."
  },
  en: {
    invite: "We'll map out how your business runs today and scope a system that fits it — no jargon, no six-month rollout.",
    book: "Book a Free Call",
    back: "All services",
    price: "One-time · RM 10,000 onwards",
    lead: "You're running your business on spreadsheets, WhatsApp, and gut feel — and it's starting to cost you. Customers slip through the cracks. Stock goes missing. Invoices pile up. This is the fix: a system built around how your business actually works, not a generic tool you have to work around.",
    modulesTitle: "What we can build",
    modulesIntro: "Business OS isn't one fixed product — it's a set of modules we build around your business. Start with the one or two that hurt most, then add the rest as you grow. You only pay for what you'll actually use.",
    coreNote: "Every build",
    coreTitle: "The core system",
    coreText: "Secure logins, staff accounts with the right access for each person, and the setup and handover that get your team using it. You pay for this once, however many modules you add.",
    terms: "The smallest build is the core plus one module — RM 10,000. You pay for the core once; every module after that just adds its own price. These are starting prices — final scope and cost are agreed with you on a discovery call, never before.",
    upkeep: "After launch, hosting and upkeep are billed separately,",
    upkeepEnd: ". We confirm the exact amount with your quote.",
    startSmall: "We'd rather get one module genuinely right than rush all of them. Start where it hurts most — add the rest when you're ready.",
    demoTitle: "See it in action",
    demoIntro: "Don't take our word for it — try it. Pick your kind of business and tap around. It's a small sample with made-up data, but it shows the idea: do one thing, and everything else updates by itself.",
    demoNote: "This is a simplified sample, not the finished product. Your system is built around how your business actually works.",
    demoOpen: "Open the full demo",
    coming: "Full demo — coming soon",
    fitTitle: "This is the right fit if:",
    fit: "You're an SME owner still stitching things together with Excel and WhatsApp. You know you need a proper system but don't want to pay for SAP or spend six months configuring Odoo. You want something that works the way your business works — built local, launched fast, and supported by someone you can actually call."
  }
};

export function ServiceContent({ locale }: { locale: Locale }) {
  const ms = locale === "ms";
  const copy = pageCopy[locale];
  const modules = moduleOptions.map((item) => ({
    title: item.title[locale],
    desc: item.desc[locale],
    price: item.price[locale],
    tag: item.tag?.[locale],
    comingSoon: item.comingSoon,
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Business OS",
        serviceType: ms ? "Sistem pengurusan bisnes" : "Custom business management system",
        description: ms ? msDescription :
          "A custom system built around how your business actually works — customer and sales tracking, invoicing, inventory, and bookings, all in one place.",
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "Malaysia" },
        offers: {
          "@type": "Offer",
          priceCurrency: "MYR",
          // A starting price, not a fixed one.
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "MYR",
            minPrice: 10000,
          },
          url: absoluteUrl(localePath("/services/business-os", locale)),
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: ms ? "Modul Business OS" : "Business OS modules",
          itemListElement: modules.filter((m) => !m.comingSoon).map((m) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: m.title,
              description: m.desc,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ms ? "Utama" : "Home", item: absoluteUrl(localePath("/", locale)) },
          { "@type": "ListItem", position: 2, name: ms ? "Servis" : "Services", item: absoluteUrl(localePath("/services", locale)) },
          { "@type": "ListItem", position: 3, name: "Business OS", item: absoluteUrl(localePath("/services/business-os", locale)) },
        ],
      },
    ],
  };

  return (
    <SitePage
      locale={locale}
      current="/services"
      jsonLd={jsonLd}
      invite={
        <>
          <p>{copy.invite}</p>
          <BookingButton locale={locale} service="Business OS" className="btn">{copy.book}</BookingButton>
        </>
      }
    >
      <header className="wrap page-head">
        <div>
          <Link href={localePath("/services", locale)} className="link-line page-back">
            <ArrowLeft aria-hidden="true" />
            {copy.back}
          </Link>
          <h1 className="display page-title">
            <ServiceMorph slug="business-os" part="title">
              <span className="inline-block">Business OS</span>
            </ServiceMorph>
          </h1>
          <ServiceMorph slug="business-os" part="price">
            <p className="display figure page-price">{copy.price}</p>
          </ServiceMorph>
        </div>
        <div className="page-foot">
          <p className="page-lead">{copy.lead}</p>
          {/* Early CTA — visitors who are already convinced don't have to scroll */}
          <div className="page-action">
            <BookingButton locale={locale} service="Business OS" className="btn">{copy.book}</BookingButton>
          </div>
        </div>
      </header>

      {/* Modules */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>{copy.modulesTitle}</h2>
          <p data-reveal style={order(1)}>{copy.modulesIntro}</p>
        </div>
        <div className="part-body">
          <div className="modules">
            {/* Core — part of every build, paid once */}
            <div className="module is-core" data-reveal>
              <p className="module-note">{copy.coreNote}</p>
              <h3>{copy.coreTitle}</h3>
              <p>{copy.coreText}</p>
              <p className="module-price">{CORE_PRICE}</p>
            </div>
            {modules.map(({ title, desc, price, tag, comingSoon }) => (
              <div
                key={title}
                className={comingSoon ? "module is-later" : "module"}
                data-reveal
              >
                {tag && <p className="module-note">{tag}</p>}
                <h3>{title}</h3>
                <p>{desc}</p>
                <p className="module-price">{price}</p>
              </div>
            ))}
          </div>
          <div className="module-terms">
            <p>{copy.terms}</p>
            <p>{copy.upkeep}{" "}
              <strong className="font-medium">{ms ? "dari RM200 sebulan" : "from RM 200 a month"}</strong>{copy.upkeepEnd}</p>
            <p>{copy.startSmall}</p>
          </div>
        </div>
      </section>

      {/* See it in action */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>{copy.demoTitle}</h2>
          <p data-reveal style={order(1)}>{copy.demoIntro}</p>
        </div>
        <div className="part-body">
          <BusinessOsDemo locale={locale} />

          <div className="demo-foot">
            <p>{copy.demoNote}</p>

            {/* The hosted demo — a link once DEMO_URL is set, "coming soon" until then */}
            {DEMO_URL ? (
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link link-line"
              >
                {copy.demoOpen}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <p className="muted">{copy.coming}</p>
            )}
          </div>
        </div>
      </section>

      <section className="wrap cols band">
        <h2 className="display" data-reveal>{copy.fitTitle}</h2>
        <p data-reveal style={order(1)}>{copy.fit}</p>
      </section>
    </SitePage>
  );
}
