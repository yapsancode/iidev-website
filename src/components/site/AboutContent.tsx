import { localizedMetadata, localePath, type Locale } from "@/lib/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Team from "@/components/sections/Team";
import { BookingButton } from "@/components/modal/BookingButton";
import { SitePage, order } from "@/components/site/chrome";
import { ORGANIZATION_ID, absoluteUrl } from "@/lib/site-config";

const descriptionEn =
  "Meet the two founders at IIDev Studio, the Malaysian software studio behind KerjaKit. We build custom business systems and web apps and help teams automate routine work.";

const descriptionMs = "Kenal Isyraf dan Imran, dua founder IIDev Studio di Malaysia. Kami bina sistem bisnes, web app dan automasi untuk kerja harian team.";

export const aboutMetadata = (locale: Locale): Metadata => localizedMetadata({
  title: locale === "ms" ? "Tentang studio software kami di Malaysia" : "About Our Software Studio in Malaysia",
  description: locale === "ms" ? descriptionMs : descriptionEn,
  alternates: { canonical: "/about" },
  openGraph: {
    title: locale === "ms" ? "Tentang IIDev Studio" : "About IIDev Studio",
    description: locale === "ms" ? descriptionMs : descriptionEn,
    url: "/about",
    type: "website",
    images: ["/opengraph-image"],
  },
}, "/about", locale);

const beliefs = [
  "Start with the people doing the work. Walk us through the job and show us where you lose time.",
  "Start small. A tool that handles one job well gives your team something to try before you invest in the next piece.",
  "Keep a person involved where judgement matters. Our own sales tool can draft a message, and a founder reviews and sends it.",
  "Stay reachable after launch. You can come back to the people who built the software when something needs to change.",
];

const beliefsMs = [
  "Tunjuk macam mana team buat kerja sekarang. Dari situ kita boleh nampak part mana yang makan masa.",
  "Mula dengan satu benda dulu. Bila team dah cuba, lagi senang nak tentukan apa yang patut dibina lepas tu.",
  "Bila perlu buat keputusan, orang yang semak. Dalam sistem sales kami, AI tolong draf mesej dan founder baca sebelum hantar.",
  "Lepas dah live pun boleh cari kami. Kalau perlu ubah apa-apa, anda boleh sembang dengan orang yang bina sistem tu.",
];

export function AboutContent({ locale }: { locale: Locale }) {
  const ms = locale === "ms";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": absoluteUrl(localePath("/about#webpage", locale)),
        url: absoluteUrl(localePath("/about", locale)),
        name: ms ? "Tentang IIDev Studio" : "About IIDev Studio",
        description: locale === "ms" ? descriptionMs : descriptionEn,
        about: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Person",
        "@id": absoluteUrl("/#isyraf-afifi"),
        name: "Isyraf Afifi",
        jobTitle: "Co-Founder & Product",
        worksFor: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Person",
        "@id": absoluteUrl("/#imran-ariff"),
        name: "Imran Ariff",
        jobTitle: "Co-Founder & Tech Lead",
        worksFor: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ms ? "Utama" : "Home", item: absoluteUrl(localePath("/", locale)) },
          { "@type": "ListItem", position: 2, name: ms ? "Tentang kami" : "About", item: absoluteUrl(localePath("/about", locale)) },
        ],
      },
    ],
  };

  return (
    <SitePage locale={locale}
      current="/about"
      jsonLd={jsonLd}
      invite={
        <>
          <h2 className="display" data-reveal>
            {ms ? "Jom sembang pasal bisnes anda." : "Let's see if we're a fit."}
          </h2>
          <p data-reveal style={order(1)}>
            {ms ? "Kita ambil 15 minit untuk sembang pasal bisnes anda, tengok apa yang tengah sangkut dan macam mana kami boleh bantu." : "Book a free 15-minute discovery call — no pitch, no pressure. Just a straight conversation about your business and whether we can help."}
          </p>
          <BookingButton locale={locale} className="btn">{ms ? "Book call percuma" : "Book a Free Call"}</BookingButton>
          <p className="foot-aside">
            <Link href={localePath("/#faq", locale)} className="link link-line">
              {ms ? "Ada soalan dulu? Tengok FAQ →" : "Got questions first? Read the FAQ →"}
            </Link>
          </p>
        </>
      }
    >
      {/* Intro */}
      <header className="wrap page-head">
        <div>
          <p className="page-kicker">{ms ? "Kenal kami" : "About us"}</p>
          <h1 className="display page-title">{ms ? "Tentang IIDev Studio" : "About IIDev Studio"}</h1>
        </div>
        <div className="page-foot">
          <div className="page-lead">
            <p>
              {ms ? "Kami Isyraf dan Imran, dua founder IIDev Studio di Malaysia. Kami bina sistem dan web app ikut cara bisnes anda bekerja. Dari mula sembang sampai sistem siap, anda deal terus dengan kami." : "We're Isyraf and Imran, the founders of IIDev Studio in Malaysia. We build custom business systems and web apps. You work directly with us from the first conversation through to handover."}
            </p>
            <p>
              {ms ? "Sistem sales kami sendiri pun mula dari satu masalah kecil. Bila orang tanya pasal projek dekat website ni, kami nak terus nampak dalam dashboard dan dapat alert dekat Telegram untuk follow up." : "Our own sales system started with a simple need. When an enquiry comes through this site, it goes into our dashboard and alerts us on Telegram so we can follow up."}
            </p>
          </div>
        </div>
      </header>

      {/* What we do */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>
            {ms ? "Apa yang kami buat" : "What we do"}          </h2>
        </div>
        <div className="part-body" data-reveal style={order(1)}>
          <p>
            {ms ? "Kalau staff kena buka spreadsheet, inbox dan sistem lain untuk urus satu booking, kami tengok mana yang boleh disambungkan. Contohnya, customer isi borang dan team sales terus dapat detail untuk follow up." : "We build tools for the work that falls between a team's spreadsheets, inbox and existing software. That could mean tracking a booking, moving an enquiry into a sales queue or using AI to draft a follow-up."}
          </p>
          <p>
            {ms ? "Kami bina produk sendiri juga. KerjaKit guna AI untuk tengok kerja mana yang sesuai dengan pengalaman anda. Lepas tu boleh adjust resume ikut kerja yang nak apply, dalam BM atau English." : "We also build products of our own. KerjaKit, our AI web app for job seekers, compares a job posting with your experience so you can decide whether to apply and prepare a résumé in English or Malay."}
          </p>
          <Link href={localePath("/services", locale)} className="link link-line">
            {ms ? "Tengok servis kami" : "See how we can help"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* What we believe */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>
            {ms ? "Cara kami buat kerja" : "What we believe"}          </h2>
        </div>
        <ul className="part-body points">
          {(ms ? beliefsMs : beliefs).map((item, index) => (
            <li key={item} data-reveal style={order(index)}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* {ms ? "Siapa yang kami bantu" : "Who we work with"} */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>
            Who we work with
          </h2>
        </div>
        <div className="part-body" data-reveal style={order(1)}>
          <p>
            {ms ? "Kami buat projek untuk bisnes di Malaysia dan pertimbangkan projek luar negara juga. Kalau team anda asyik kena kumpul info yang sama setiap minggu, tunjuk satu contoh. Dari situ kita boleh mula." : "We work with Malaysian businesses and consider projects further afield. If your team is piecing together the same information every week, bring an example. That gives us a place to start."}
          </p>
        </div>
      </section>

      {/* Founders */}
      <Team locale={locale} />
    </SitePage>
  );
}
