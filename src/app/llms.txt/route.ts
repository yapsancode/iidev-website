import {
  CONTACT_EMAIL,
  SITE_URL,
  WHATSAPP_DISPLAY,
  absoluteUrl,
} from "@/lib/site-config";

// Built once at build time, like robots.txt and sitemap.xml.
export const dynamic = "force-static";

const body = `# IIDev Studio

> IIDev Studio is a software studio in Malaysia. We build custom business systems and web apps, and use AI and automation to help teams track enquiries, connect tools, and reduce repetitive work.

Isyraf Afifi (Co-Founder & Product) and Imran Ariff (Co-Founder & Tech Lead) work directly with clients. We focus on Malaysian businesses and consider international projects. All prices are in Malaysian ringgit (RM).

## Software services
- [Business OS](${absoluteUrl("/services/business-os")}) is a custom business system. Clients choose modules for sales, invoicing, inventory, bookings or reporting. The core is RM 6,000 and modules start at RM 4,000 each. The smallest build starts at RM 10,000. Hosting and upkeep start at RM 200 per month. The MyInvois module is planned.
- [Web apps, AI and automation](${absoluteUrl("/services")}) projects are scoped around the team's workflow. The studio's [sales system walkthrough](${absoluteUrl("/en/work/sales-system")}) shows how a website enquiry reaches the dashboard, alerts the founders on Telegram and leads to a draft reply for review.
- IIDev Studio built a bot that copies team updates and photos from WhatsApp to the matching Telegram topic.
- [KerjaKit](https://kerjakit.com) is IIDev Studio's own AI product. It helps job seekers compare roles with their experience and prepare résumés in English or Malay.

## Website and SEO services
The studio also builds websites for local businesses.
- [Website Audit](${absoluteUrl("/services/website-audit")}): A paid review of your website and Google presence with a prioritised fix list. RM 500, credited back in full if you start a project with us within 30 days.
- [Web Presence](${absoluteUrl("/services/web-presence")}): Get your business online properly — a fast, credible, SEO-ready website you fully own. One-time, RM 1,000–3,000.
- [Search-Ready Website](${absoluteUrl("/services/search-ready")}): A website built to be found on Google — keyword research, on-page SEO, and Google Business Profile setup. One-time, RM 3,000–6,000.
- [Growth Retainer](${absoluteUrl("/services/growth-retainer")}): Ongoing monthly SEO — content, technical fixes, rank tracking, and plain-language reporting. RM 1,000–2,000 per month.

## Key pages
- [Bahasa Melayu](${SITE_URL}) · [English](${absoluteUrl("/en")}). The main site opens in Malay. Each marketing page links to its equivalent in the other language.
- [Services & pricing](${absoluteUrl("/services")}): Custom systems, web apps, AI, automation, websites and SEO.
- [About](${absoluteUrl("/about")}): The studio, the founders, and how we work.
- [FAQ](${absoluteUrl("/#faq")}): Common questions about working with the studio.

## Contact
- WhatsApp: ${WHATSAPP_DISPLAY}
- Email: ${CONTACT_EMAIL}
- The fastest way to start is a free 15-minute discovery call, booked over WhatsApp.

`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
