import { localePath, localizedMetadata, type Locale } from "@/lib/locale";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookingButton } from "@/components/modal/BookingButton";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SitePage } from "@/components/site/chrome";
import { ServiceMorph } from "@/components/ui/ServiceMorph";
import { absoluteUrl } from "@/lib/site-config";

const tiers = [
  {
    title: "Website Audit",
    price: {
      en: "RM 500",
      ms: "RM 500"
    },
    monthly: false,
    description: {
      en: "Get a prioritised fix list for your website and Google presence. We credit the full fee if you start a project with us within 30 days.",
      ms: "Kami check website dan profil Google anda, lepas tu bagi senarai apa yang perlu dibaiki dulu. Kalau mula projek dalam 30 hari, kami tolak penuh yuran audit daripada harga projek."
    },
    href: "/services/website-audit"
  },
  {
    title: "Web Presence",
    price: {
      en: "RM 1,000 – 3,000",
      ms: "RM 1,000 – 3,000"
    },
    monthly: false,
    description: {
      en: "For new businesses getting online for the first time. Basic but solid — SEO-ready foundation, mobile optimised, fast loading.",
      ms: "Website pertama untuk bisnes anda. Ringan, senang guna dekat telefon dan siap dengan asas SEO."
    },
    href: "/services/web-presence"
  },
  {
    title: "Search-Ready Website",
    price: {
      en: "RM 3,000 – 6,000",
      ms: "RM 3,000 – 6,000"
    },
    monthly: false,
    description: {
      en: "For businesses that want to actually be found on Google. Website + on-page SEO setup + Google Business Profile + keyword research.",
      ms: "Untuk bisnes yang nak customer jumpa mereka dekat Google. Termasuk website, keyword research, SEO dan setup Google Business Profile."
    },
    href: "/services/search-ready"
  },
  {
    title: "Growth Retainer",
    price: {
      en: "RM 1,000 – 2,000 / month",
      ms: "RM 1,000 – 2,000 sebulan"
    },
    monthly: true,
    description: {
      en: "For businesses ready to invest consistently in growing online. Ongoing SEO, content updates, performance reporting, rank tracking.",
      ms: "Kami urus SEO dan update content setiap bulan. Anda boleh tengok perubahan ranking dan apa yang kami buat dalam report bulanan."
    },
    href: "/services/growth-retainer"
  }
];

export function serviceMetadata(locale: Locale) {
  const ms = locale === "ms";
  const description = ms
    ? "Sistem khas untuk bisnes, web app, AI dan automasi untuk team di Malaysia. Tengok harga Business OS dari RM10,000, pakej website dan servis SEO."
    : "Custom business systems, web apps, AI and workflow automation for Malaysian teams. Explore Business OS from RM 10,000, plus website and SEO services.";
  const title = ms ? "Servis dan harga untuk sistem bisnes dan automasi" : "Services & Pricing for Custom Software and Automation";
  return localizedMetadata({
    title,
    description,
    openGraph: {
      title: ms ? "Servis dan harga | IIDev Studio" : "Services & Pricing | IIDev Studio",
      description,
      type: "website",
      images: ["/opengraph-image"],
    },
  }, "/services", locale);
}

const pageCopy = {
  ms: {
    invite: "Pilih satu kerja yang team selalu buat manual. Dalam call percuma 15 minit, kita tengok langkah tu sama-sama dan bincang apa yang boleh kami bina.",
    book: "Book call percuma",
    kicker: "Servis dan harga",
    title: "Software untuk bisnes anda.",
    lead: "Kami bina sistem dan web app ikut cara team anda bekerja. Kami boleh sambungkan app yang anda dah pakai dan guna AI untuk ringankan kerja yang selalu berulang.",
    custom: "Sistem khas untuk bisnes",
    business: "Pilih bahagian yang nak diurus dalam satu tempat, macam sales, invois, booking atau stok. Kami bina modul ikut cara staff buat kerja. Bila dah sedia, boleh tambah modul lain.",
    businessPrice: "Sekali bayar · Dari RM10,000",
    details: "Tengok apa yang termasuk",
    apps: "Web app, AI dan automasi",
    kerja: "KerjaKit ialah web app yang kami bina dan urus sendiri. Ia bantu pencari kerja pilih jawatan yang sesuai dengan pengalaman mereka, lepas tu adjust resume dalam BM atau English.",
    tokyo: "Team Tokyo Paradise share update dan gambar dekat WhatsApp. Bot yang kami bina copy setiap post ke topik Telegram yang betul. Staff cuma perlu post sekali.",
    internal: "Bila orang mesej melalui borang kami, detail terus masuk dalam sales dashboard dan kami dapat alert dekat Telegram. AI boleh draf mesej follow up untuk kami check sebelum hantar. Kalau flow team anda lain, kita ikut cara team anda buat kerja.",
    kerjaLink: "Tengok KerjaKit",
    web: "Website dan SEO",
    local: "Kami bina website supaya customer dekat kawasan anda senang jumpa bisnes, tengok servis dan terus hubungi team anda."
  },
  en: {
    invite: "Bring a task your team does by hand. On a free 15-minute call, we’ll look at the steps together and discuss what we could build.",
    book: "Book a Free Call",
    kicker: "Services & pricing",
    title: "Software for your business.",
    lead: "We build custom business systems and web apps, connect the tools your team uses, and use AI to help with repetitive work.",
    custom: "Custom business systems",
    business: "Choose the part of your business you want to bring into one place, such as sales, invoicing, bookings or stock. We build that module around how your staff work. You can add more later.",
    businessPrice: "One-time · RM 10,000 onwards",
    details: "See what you get",
    apps: "Web apps, AI and automation",
    kerja: "Some jobs need an app of their own. KerjaKit is one we built and run at IIDev Studio. It compares job postings with a person’s experience and helps them prepare a résumé in English or Malay.",
    tokyo: "At Tokyo Paradise, staff post updates and photos in WhatsApp. We built a bot that copies each team’s posts into its Telegram topic, so staff only have to post once.",
    internal: "Our own enquiry form saves leads to our sales dashboard and alerts us on Telegram. A founder can use AI to draft a follow-up and review it before sending. We scope custom app and automation projects around the steps you need.",
    kerjaLink: "Explore KerjaKit",
    web: "Websites and SEO",
    local: "We build websites that help local customers find your business, see what you offer and get in touch."
  }
};

export function ServiceContent({ locale }: { locale: Locale }) {
  const ms = locale === "ms";
  const copy = pageCopy[locale];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ms ? "Utama" : "Home", item: absoluteUrl(localePath("/", locale)) },
      { "@type": "ListItem", position: 2, name: ms ? "Servis" : "Services", item: absoluteUrl(localePath("/services", locale)) },
    ],
  };
  return (
    <SitePage
      locale={locale}
      current="/services"
      jsonLd={breadcrumbJsonLd}
      invite={
        <>
          <p>{copy.invite}</p>
          <BookingButton locale={locale} className="btn">{copy.book}</BookingButton>
        </>
      }
    >
      <header className="wrap page-head">
        <div>
          <p className="page-kicker">{copy.kicker}</p>
          <h1 className="display page-title">{copy.title}</h1>
        </div>
        <div className="page-foot">
          <p className="page-lead">{copy.lead}</p>
        </div>
      </header>

      <div className="ladder">
        <Link href={localePath("/services/business-os", locale)} className="rung on-accent">
          <p className="rung-kind">{copy.custom}</p>
          <div className="rung-main">
            <h2 className="display rung-title">
              <ServiceMorph slug="business-os" part="title">
                <span>Business OS</span>
              </ServiceMorph>
            </h2>
            <p className="rung-text">{copy.business}</p>
          </div>
          <div className="rung-side">
            <ServiceMorph slug="business-os" part="price">
              <p className="rung-price">{copy.businessPrice}</p>
            </ServiceMorph>
            <span className="rung-more">
              {copy.details}
              <ArrowRight aria-hidden="true" />
            </span>
          </div>
        </Link>
      </div>

      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display">{copy.apps}</h2>
        </div>
        <div className="part-body">
          <p>{copy.kerja}</p>
          <p>{copy.tokyo}</p>
          <p>{copy.internal}</p>
          <a href="https://kerjakit.com" className="link link-line">
            {copy.kerjaLink}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section aria-labelledby="website-services">
        <div className="wrap cols part">
          <div className="part-head">
            <h2 className="display" id="website-services">{copy.web}</h2>
          </div>
          <div className="part-body">
            <p>{copy.local}</p>
          </div>
        </div>
        <div className="ladder">
          {tiers.map((tier) => (
            <ServiceCard
              key={tier.title}
              title={tier.title}
              href={localePath(tier.href, locale)}
              price={tier.price[locale]}
              target={tier.monthly ? (ms ? "Bulanan" : "Monthly") : (ms ? "Sekali bayar" : "One-time")}
              description={tier.description[locale]}
              moreLabel={copy.details}
            />
          ))}
        </div>
      </section>
    </SitePage>
  );
}
