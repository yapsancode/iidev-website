import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookingButton } from "@/components/modal/BookingButton";
import { SiteBar, SiteFooter, SkipLink, order } from "@/components/site/chrome";
import { getConcepts } from "@/lib/concepts";
import { localePath, type Locale } from "@/lib/locale";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site-config";
import { homeCopy } from "./copy";
import { BlankSentence } from "./BlankSentence";
import { ConceptTile } from "./ConceptTile";
import { ProcessStack } from "./ProcessStack";
import { ProjectReel } from "./ProjectReel";
import { StageVideo } from "./StageVideo";

/* --------------------------------------------------------------------- Hero */

type HomeSectionProps = { locale?: Locale };

export function HomeHero({ locale = "ms" }: HomeSectionProps) {
  const { hero } = homeCopy[locale];
  return (
    <header className="hero">
      <SkipLink locale={locale} />
      <SiteBar locale={locale} />

      <div className="wrap hero-body">
        <h1 className="display hero-sentence" data-rise>
          {hero.title}
        </h1>
        <div className="hero-foot">
          <p data-rise style={order(1)}>
            {hero.intro}
          </p>
          <div className="hero-actions" data-rise style={order(2)}>
            <a href="#work" className="btn">{hero.work}</a>
            <BookingButton locale={locale} className="link link-line">{hero.talk}</BookingButton>
          </div>
        </div>
      </div>
    </header>
  );
}

/* --------------------------------------------------------------------- Work */

export interface Shot {
  kind: "desk" | "phone";
  src: string;
  size: [number, number];
  alt: string;
}

interface ProjectLink {
  href: string;
  label: string;
  lang?: string;
}

export interface Project {
  title: string;
  /** What kind of work it is, said first and in plain words. */
  kind?: string;
  text: string;
  /** The first link is also where the picture goes. */
  links: [ProjectLink, ...ProjectLink[]];
  shots: Shot[];
}

export function HomeWork({ locale = "ms" }: HomeSectionProps) {
  const { work } = homeCopy[locale];
  const listed: Project[] = [{
    title: "Locum Connect",
    kind: work.locumKind,
    text: work.locumText,
    links: [{ href: "https://locum-connect.com/", label: work.locumLink }],
    shots: [
      {
        kind: "desk",
        src: "/images/locum-connect.png",
        size: [1908, 875],
        alt: work.locumAlt,
      },
    ],
  }];

  return (
    <section id="work" aria-label={work.label} className="wrap work">
      <section className="product-work" aria-labelledby="our-products">
        <h2 id="our-products" className="work-heading">{work.products}</h2>
        <article className="project project-wide">
          <a
            href="https://kerjakit.com"
            target="_blank"
            rel="noopener noreferrer"
            className="project-visual"
            aria-label={`${work.kerjaKitLink} (${work.newTab})`}
            data-reveal
          >
            <span className="shot shot-desk">
              <Image
                src="/images/work/kerjakit-desktop.png"
                width={1180}
                height={1000}
                sizes="(max-width: 899px) 86vw, 48vw"
                alt={work.kerjaKitAlt}
              />
              <StageVideo src="/videos/work/kerjakit-desktop.mp4" />
            </span>
          </a>
          <div className="project-text" data-reveal>
            <h3 className="display project-title">KerjaKit</h3>
            <div className="project-body">
              <p>
                {work.kerjaKitSummary}
              </p>
              <p className="project-links">
                <a href="https://kerjakit.com" target="_blank" rel="noopener noreferrer" className="link">
                  {work.kerjaKitLink}
                </a>
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="systems-work" aria-labelledby="our-systems">
        <h2 id="our-systems" className="work-heading">{work.systems}</h2>
        <article className="system-story" data-reveal>
          <h3 className="display project-title">{work.tokyoTitle}</h3>
          <p>
            {work.tokyoIntro} <code>#haul</code> {work.tokyoEnd}
          </p>
        </article>
        <article className="system-story" data-reveal>
          <h3 className="display project-title">{work.salesTitle}</h3>
          <p>
            {work.salesText}
          </p>
        </article>
      </section>

      <section className="additional-work" aria-labelledby="more-work">
        <h2 id="more-work" className="work-heading">{work.more}</h2>
        <ProjectReel projects={listed} newTabLabel={work.newTab} />
        <ConceptTile concepts={getConcepts(locale)} locale={locale} />
      </section>
    </section>
  );
}

/* ----------------------------------------------------------------- Founders */

export function HomeFounders({ locale = "ms" }: HomeSectionProps) {
  const { founders } = homeCopy[locale];
  return (
    <section id="founders" aria-label={founders.label} className="wrap cols founders">
      <dl className="founders-facts" data-reveal>
        <div>
          <dt>{founders.where}</dt>
          <dd>Malaysia</dd>
        </div>
        <div>
          <dt>{founders.registered}</dt>
          <dd>SSM 202603215168</dd>
        </div>
        <div>
          <dt>WhatsApp</dt>
          <dd>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link">
              {WHATSAPP_DISPLAY}
            </a>
          </dd>
        </div>
      </dl>

      <div className="founders-text" data-reveal style={order(1)}>
        <p>
          <span className="founders-portrait">
            <Image
              src="/images/isyraf-afifi.jpg"
              width={400}
              height={533}
              sizes="180px"
              alt={founders.portrait}
            />
          </span>
          {founders.intro}
        </p>
        <p>
          {founders.agreement}{" "}
          <Link href={localePath("/about", locale)} className="link">
            {founders.link}
          </Link>
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Price */

export function HomePrice({ locale = "ms" }: HomeSectionProps) {
  const { price } = homeCopy[locale];
  return (
    <section id="prices" className="wrap price on-accent">
      <h2 className="display price-sentence">
        <span data-reveal>{price.title}</span>
        <span data-reveal style={order(1)}>
          {price.from} <span className="price-figure">RM&nbsp;10,000</span>
        </span>
      </h2>
      <div className="price-foot">
        <p data-reveal style={order(2)}>
          {price.text}
        </p>
        <Link href={localePath("/services", locale)} className="btn" data-reveal style={order(3)}>
          {price.link}
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Process */

export function HomeProcess({ locale = "ms" }: HomeSectionProps) {
  const { processTitle, steps } = homeCopy[locale];
  return (
    <section id="process" className="wrap">
      <h2 className="sr-only">{processTitle}</h2>
      <ol className="process">
        {steps.map((step, index) => (
          <li key={step.line} style={{ "--n": index } as CSSProperties}>
            <h3 className="display" data-reveal>
              {step.line}
            </h3>
            <p data-reveal style={order(1)}>
              {step.text}
            </p>
          </li>
        ))}
      </ol>
      <ProcessStack />
    </section>
  );
}

/* ---------------------------------------------------------------- Questions */

export function HomeFaq({ locale = "ms" }: HomeSectionProps) {
  const { faqTitle, faqs } = homeCopy[locale];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <section id="faq" className="wrap faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h2 className="display faq-heading" data-reveal>
        {faqTitle}
      </h2>
      {/* Native <details>: every answer is in the HTML and needs no script. */}
      <div className="cols">
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details key={item.q} name="faq" className="faq-item" data-reveal style={order(index)}>
              <summary>
                {item.q}
                <span className="faq-chevron" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- The sentence with a blank */

export function HomeContact({ locale = "ms" }: HomeSectionProps) {
  return (
    <section id="contact" aria-label={homeCopy[locale].contact} className="wrap blank">
      <BlankSentence locale={locale} />
    </section>
  );
}

/* ------------------------------------------------------------------- Footer */

export function HomeFooter({ locale = "ms" }: HomeSectionProps) {
  const { close } = homeCopy[locale];
  return (
    <SiteFooter locale={locale}>
      <h2 className="display" data-reveal>
        {close.title}
      </h2>
      <p data-reveal style={order(1)}>
        {close.text}
      </p>
      <BookingButton locale={locale} className="btn">{close.button}</BookingButton>
    </SiteFooter>
  );
}
