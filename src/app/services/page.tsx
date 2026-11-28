import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookingButton } from "@/components/modal/BookingButton";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SitePage } from "@/components/site/chrome";
import { ServiceMorph } from "@/components/ui/ServiceMorph";
import { SITE_URL, absoluteUrl } from "@/lib/site-config";

const servicesDescription =
  "Custom business systems, web apps, AI and workflow automation for Malaysian teams. Explore Business OS from RM 10,000, plus website and SEO services.";

export const metadata: Metadata = {
  title: "Services & Pricing for Custom Software and Automation",
  description: servicesDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services & Pricing | IIDev Studio",
    description: servicesDescription,
    url: "/services",
    type: "website",
    images: ["/opengraph-image"],
  },
};

const tiers = [
  {
    title: "Website Audit",
    price: "RM 500",
    target: "One-time",
    description:
      "Get a prioritised fix list for your website and Google presence. We credit the full fee if you start a project with us within 30 days.",
    href: "/services/website-audit",
  },
  {
    title: "Web Presence",
    price: "RM 1,000 – 3,000",
    target: "One-time",
    description:
      "For new businesses getting online for the first time. Basic but solid — SEO-ready foundation, mobile optimised, fast loading.",
    href: "/services/web-presence",
  },
  {
    title: "Search-Ready Website",
    price: "RM 3,000 – 6,000",
    target: "One-time",
    description:
      "For businesses that want to actually be found on Google. Website + on-page SEO setup + Google Business Profile + keyword research.",
    href: "/services/search-ready",
  },
  {
    title: "Growth Retainer",
    price: "RM 1,000 – 2,000 / month",
    target: "Monthly",
    description:
      "For businesses ready to invest consistently in growing online. Ongoing SEO, content updates, performance reporting, rank tracking.",
    href: "/services/growth-retainer",
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: absoluteUrl("/services"),
    },
  ],
};

export default function ServicesPage() {
  return (
    <SitePage
      current="/services"
      jsonLd={breadcrumbJsonLd}
      invite={
        <>
          <p>
            Bring a task your team does by hand. On a free 15-minute call,
            we’ll look at the steps together and discuss what we could build.
          </p>
          <BookingButton className="btn">Book a Free Call</BookingButton>
        </>
      }
    >
      <header className="wrap page-head">
        <div>
          <p className="page-kicker">Services &amp; pricing</p>
          <h1 className="display page-title">
            Software for your business.
          </h1>
        </div>
        <div className="page-foot">
          <p className="page-lead">
            We build custom business systems and web apps, connect the tools
            your team uses, and use AI to help with repetitive work.
          </p>
        </div>
      </header>

      <div className="ladder">
        <Link href="/services/business-os" className="rung on-accent">
          <p className="rung-kind">Custom business systems</p>
          <div className="rung-main">
            <h2 className="display rung-title">
              <ServiceMorph slug="business-os" part="title">
                <span>Business OS</span>
              </ServiceMorph>
            </h2>
            <p className="rung-text">
              Choose the part of your business you want to bring into one
              place, such as sales, invoicing, bookings or stock. We build
              that module around how your staff work. You can add more later.
            </p>
          </div>
          <div className="rung-side">
            <ServiceMorph slug="business-os" part="price">
              <p className="rung-price">One-time · RM 10,000 onwards</p>
            </ServiceMorph>
            <span className="rung-more">
              See what you get
              <ArrowRight aria-hidden="true" />
            </span>
          </div>
        </Link>
      </div>

      <section className="wrap cols part">
        <div className="part-head">
          <h2 className="display">Web apps, AI and automation</h2>
        </div>
        <div className="part-body">
          <p>
            Some jobs need an app of their own. KerjaKit is one we built and
            run at IIDev Studio. It compares job postings with a person’s
            experience and helps them prepare a résumé in English or Malay.
          </p>
          <p>
            Other jobs need two tools to talk to each other. Our own enquiry
            form saves leads to our sales dashboard and alerts us on Telegram.
            A founder can use AI to draft a follow-up and review it before sending.
            We scope custom app and automation projects around the steps you need.
          </p>
          <a href="https://kerjakit.com" className="link link-line">
            Explore KerjaKit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section aria-labelledby="website-services">
        <div className="wrap cols part">
          <div className="part-head">
            <h2 className="display" id="website-services">Websites and SEO</h2>
          </div>
          <div className="part-body">
            <p>
              We also build websites for customers looking for a local business.
              For Klinik Mekar, a 24-hour clinic in Serdang, we built a site
              where patients can find a doctor and start a booking on WhatsApp.
            </p>
            <a href="https://klinikmekar.com" className="link link-line">
              Visit Klinik Mekar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="ladder">
          {tiers.map((tier) => (
            <ServiceCard key={tier.title} {...tier} />
          ))}
        </div>
      </section>
    </SitePage>
  );
}
