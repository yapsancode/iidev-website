import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookingButton } from "@/components/modal/BookingButton";
import { SiteBar, SiteFooter, SkipLink, order } from "@/components/site/chrome";
import { CONCEPTS } from "@/lib/concepts";
import { BRAND_NAME, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site-config";
import { BlankSentence } from "./BlankSentence";
import { ConceptTile } from "./ConceptTile";
import { ProcessStack } from "./ProcessStack";
import { ProjectReel } from "./ProjectReel";
import { StageVideo } from "./StageVideo";

/* --------------------------------------------------------------------- Hero */

export function HomeHero() {
  return (
    <header className="hero">
      <SkipLink />
      <SiteBar />

      <div className="wrap hero-body">
        <h1 className="display hero-sentence" data-rise>
          What still runs on spreadsheets and follow-up messages?
        </h1>
        <div className="hero-foot">
          <p data-rise style={order(1)}>
            We’re IIDev Studio, a software studio in Malaysia. We build custom
            business systems and web apps, and use AI and automation to help
            teams track enquiries, connect their tools, and spend less time on
            repetitive work.
          </p>
          <div className="hero-actions" data-rise style={order(2)}>
            <a href="#work" className="btn">See what we’ve built</a>
            <BookingButton className="link link-line">Tell us what you’re working on</BookingButton>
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

/** A list under the stages, all rows the same size (ProjectReel). */
const LISTED: Project[] = [
  {
    title: "Klinik Mekar 24 Jam",
    kind: "Client website.",
    text: "A 24-hour clinic in Serdang. We built seven pages and a booking button that opens WhatsApp with the patient's first message already written. Live since October 2025.",
    links: [{ href: "https://klinikmekar.com", label: "Visit klinikmekar.com" }],
    shots: [
      {
        kind: "desk",
        src: "/images/work/klinik-mekar-desktop.png",
        size: [1180, 1000],
        alt: "Home page of the Klinik Mekar website, with buttons to book an appointment, find doctors and call for an emergency",
      },
      {
        kind: "phone",
        src: "/images/work/klinik-mekar-phone.png",
        size: [500, 1000],
        alt: "The Klinik Mekar website on a phone",
      },
    ],
  },
  {
    title: "Locum Connect",
    kind: "Our own project.",
    text: "A platform where Malaysian doctors find locum shifts, gathered into one list they can filter and search.",
    links: [{ href: "https://locum-connect.com/", label: "Visit locum-connect.com" }],
    shots: [
      {
        kind: "desk",
        src: "/images/locum-connect.png",
        size: [1908, 875],
        alt: "Home page of Locum Connect, the locum platform for Malaysian doctors",
      },
    ],
  },
];

export function HomeWork() {
  return (
    <section id="work" aria-label="Work" className="wrap work">
      <section className="product-work" aria-labelledby="our-products">
        <h2 id="our-products" className="work-heading">Our products</h2>
        <article className="project project-wide">
          <a
            href="https://kerjakit.com"
            target="_blank"
            rel="noopener noreferrer"
            className="project-visual"
            aria-label="Visit KerjaKit (opens in a new tab)"
            data-reveal
          >
            <span className="shot shot-desk">
              <Image
                src="/images/work/kerjakit-desktop.png"
                width={1180}
                height={1000}
                sizes="(max-width: 899px) 86vw, 48vw"
                alt="KerjaKit home page with the headline ‘See which jobs deserve your attention’"
              />
              <StageVideo src="/videos/work/kerjakit-desktop.mp4" />
            </span>
          </a>
          <div className="project-text" data-reveal>
            <h3 className="display project-title">KerjaKit</h3>
            <div className="project-body">
              <p>
                Our AI web app helps job seekers decide where to apply and
                tailor a résumé using their own experience. It works in English
                and Malay.
              </p>
              <p className="project-links">
                <a href="https://kerjakit.com" target="_blank" rel="noopener noreferrer" className="link">
                  Visit KerjaKit
                </a>
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="systems-work" aria-labelledby="our-systems">
        <h2 id="our-systems" className="work-heading">Systems we’ve built</h2>
        <article className="system-story" data-reveal>
          <h3 className="display project-title">Our internal sales system</h3>
          <p>
            We built one place to track enquiries, follow-ups and replies.
            A new enquiry alerts us on Telegram. Our AI assistant can look up
            a prospect and draft a reply for a founder to review and send.
          </p>
        </article>
      </section>

      <section className="additional-work" aria-labelledby="more-work">
        <h2 id="more-work" className="work-heading">More studio work</h2>
        <ProjectReel projects={LISTED} />
        <ConceptTile concepts={CONCEPTS} />
      </section>
    </section>
  );
}

/* ----------------------------------------------------------------- Founders */

export function HomeFounders() {
  return (
    <section id="founders" aria-label="Founders" className="wrap cols founders">
      <dl className="founders-facts" data-reveal>
        <div>
          <dt>Where</dt>
          <dd>Malaysia</dd>
        </div>
        <div>
          <dt>Registered</dt>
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
              alt="Isyraf Afifi, co-founder of IIDev Studio"
            />
          </span>
          Isyraf Afifi and Imran Ariff are {BRAND_NAME}. Isyraf looks after
          the product and is the person you talk to. Imran leads the build.
          There is no sales team and nothing is outsourced, so the people who
          hear what your business needs are the people who build your software.
        </p>
        <p>
          We’re based in Malaysia. We agree on what the software should do,
          who will use it and what it will cost before we start building.{" "}
          <Link href="/about" className="link">
            More about us
          </Link>
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Price */

export function HomePrice() {
  return (
    <section id="prices" className="wrap price on-accent">
      <h2 className="display price-sentence">
        <span data-reveal>A custom business system</span>
        <span data-reveal style={order(1)}>
          from <span className="price-figure">RM&nbsp;10,000</span>
        </span>
      </h2>
      <div className="price-foot">
        <p data-reveal style={order(2)}>
          Start with the part your team needs, like bookings or invoicing.
          The price includes the core system and one module. Hosting and
          upkeep are separate.
        </p>
        <Link href="/services" className="btn" data-reveal style={order(3)}>
          See services and prices
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Process */

const STEPS = [
  {
    line: "First we listen.",
    text: "Show us how your team handles the task today and where it slows down.",
  },
  {
    line: "Then we agree a price.",
    text: "We agree on the workflow, scope, price and timeline before we build.",
  },
  {
    line: "We build in rounds.",
    text: "Design and development move in short rounds, with clear points for your feedback.",
  },
  {
    line: "Then we stay.",
    text: "We handle the launch and remain reachable for updates and whatever comes next.",
  },
] as const;

export function HomeProcess() {
  return (
    <section id="process" className="wrap">
      <h2 className="sr-only">How we work</h2>
      <ol className="process">
        {STEPS.map((step, index) => (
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

/**
 * One source of truth: the visible list and the FAQPage JSON-LD are both made
 * from this array, so the structured data can never drift from the page.
 */
const FAQS = [
  {
    q: "What can you build for my team?",
    a: "We build web apps and systems for work like managing customers, sending quotes and tracking bookings. We can connect tools you already use, automate repeated steps, or add AI where a person can review its work.",
  },
  {
    q: "Can we start with one workflow?",
    a: "Yes. Bring us one task your team repeats, such as following up on enquiries. We’ll map how it works today and agree on the smallest useful first version.",
  },
  {
    q: "How much does a custom system cost?",
    a: "Business OS starts at RM 10,000 for the core system and one module. Hosting and upkeep start at RM 200 a month. We confirm the scope and price before work starts.",
  },
  {
    q: "Do you still build websites and help with SEO?",
    a: "Yes. We build websites for Malaysian businesses and offer search and SEO services. The services page lists the website packages and ongoing search work.",
  },
  {
    q: "How do I get started?",
    a: `Book a free 15-minute call or message us on WhatsApp at ${WHATSAPP_DISPLAY}. Tell us who does the work, which tools they use and where they lose time.`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export function HomeFaq() {
  return (
    <section id="faq" className="wrap faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h2 className="display faq-heading" data-reveal>
        Questions owners ask us
      </h2>
      {/* Native <details>: every answer is in the HTML and needs no script. */}
      <div className="cols">
        <div className="faq-list">
          {FAQS.map((item, index) => (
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

export function HomeContact() {
  return (
    <section id="contact" aria-label="Message us on WhatsApp" className="wrap blank">
      <BlankSentence />
    </section>
  );
}

/* ------------------------------------------------------------------- Footer */

export function HomeFooter() {
  return (
    <SiteFooter>
      <h2 className="display" data-reveal>
        Or book a free call
      </h2>
      <p data-reveal style={order(1)}>
        Fifteen minutes. We talk through what is not working, what you
        need next, and whether we are the right fit.
      </p>
      <BookingButton className="btn">Book a free call</BookingButton>
    </SiteFooter>
  );
}
