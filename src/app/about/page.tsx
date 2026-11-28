import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Team from "@/components/sections/Team";
import { BookingButton } from "@/components/modal/BookingButton";
import { SitePage, order } from "@/components/site/chrome";
import { ORGANIZATION_ID, SITE_URL, absoluteUrl } from "@/lib/site-config";

const aboutDescription =
  "Meet the two founders at IIDev Studio, the Malaysian software studio behind KerjaKit. We build custom business systems and web apps and help teams automate routine work.";

export const metadata: Metadata = {
  title: "About Our Software Studio in Malaysia",
  description: aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About IIDev Studio",
    description: aboutDescription,
    url: "/about",
    type: "website",
    images: ["/opengraph-image"],
  },
};

const beliefs = [
  "Start with the people doing the work. Walk us through the job and show us where you lose time.",
  "Start small. A tool that handles one job well gives your team something to try before you invest in the next piece.",
  "Keep a person involved where judgement matters. Our own sales tool can draft a message, and a founder reviews and sends it.",
  "Stay reachable after launch. You can come back to the people who built the software when something needs to change.",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": absoluteUrl("/about#webpage"),
      url: absoluteUrl("/about"),
      name: "About IIDev Studio",
      description: aboutDescription,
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
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: absoluteUrl("/about") },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <SitePage
      current="/about"
      jsonLd={jsonLd}
      invite={
        <>
          <h2 className="display" data-reveal>
            Let&apos;s see if we&apos;re a fit.
          </h2>
          <p data-reveal style={order(1)}>
            Book a free 15-minute discovery call — no pitch, no pressure. Just a
            straight conversation about your business and whether we can help.
          </p>
          <BookingButton className="btn">Book a Free Call</BookingButton>
          <p className="foot-aside">
            <Link href="/#faq" className="link link-line">
              Got questions first? Read the FAQ →
            </Link>
          </p>
        </>
      }
    >
      {/* Intro */}
      <header className="wrap page-head">
        <div>
          <p className="page-kicker">About us</p>
          <h1 className="display page-title">About IIDev Studio</h1>
        </div>
        <div className="page-foot">
          <div className="page-lead">
            <p>
              We&apos;re Isyraf and Imran, the founders of IIDev Studio in Malaysia.
              We build custom business systems and web apps. You work directly
              with us from the first conversation through to handover.
            </p>
            <p>
              Our own sales system started with a simple need. When an enquiry
              comes through this site, it goes into our dashboard and alerts us
              on Telegram so we can follow up.
            </p>
          </div>
        </div>
      </header>

      {/* What we do */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>
            What we do
          </h2>
        </div>
        <div className="part-body" data-reveal style={order(1)}>
          <p>
            We build tools for the work that falls between a team&apos;s spreadsheets,
            inbox and existing software. That could mean tracking a booking, moving
            an enquiry into a sales queue or using AI to draft a follow-up.
          </p>
          <p>
            We also build products of our own. KerjaKit, our AI web app for job
            seekers, compares a job posting with your experience so you can decide
            whether to apply and prepare a résumé in English or Malay.
          </p>
          <Link href="/services" className="link link-line">
            See how we can help
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* What we believe */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>
            What we believe
          </h2>
        </div>
        <ul className="part-body points">
          {beliefs.map((item, index) => (
            <li key={item} data-reveal style={order(index)}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Who we work with */}
      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display" data-reveal>
            Who we work with
          </h2>
        </div>
        <div className="part-body" data-reveal style={order(1)}>
          <p>
            We work with Malaysian businesses and consider projects further afield.
            If your team is piecing together the same information every week,
            bring an example. That gives us a place to start.
          </p>
        </div>
      </section>

      {/* Founders */}
      <Team />
    </SitePage>
  );
}
