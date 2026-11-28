import type { Locale } from "./locale";

/**
 * Every concept site: a website we designed for a business that does not exist. The /concept
 * page lists them all, and the tile on the home page shows them in turn, in this order.
 *
 * To add one: sync its files into public/concept/<slug>, add a route like
 * src/app/concept/tariklagi/route.ts, then add it here with a 500 × 1000 phone screenshot in
 * public/images/work.
 */

export interface ConceptLink {
  href: string;
  label: string;
  lang?: string;
}

export interface Concept {
  name: string;
  /** The kind of business, so a visitor can find their own. */
  trade: string;
  /** Says plainly that the business is made up and not a client. */
  text: string;
  /** The first link is the concept itself. */
  links: [ConceptLink, ...ConceptLink[]];
  /** A 500 × 1000 screenshot of the concept on a phone. */
  shot: string;
  alt: string;
  /** A silent recording of the same page scrolling, played over the picture on /concept. */
  video?: string;
}

export function getConcepts(locale: Locale): Concept[] {
  const ms = locale === "ms";
  return [
    {
      name: "Senja Dental",
      trade: ms ? "Klinik gigi" : "Dental clinic",
      text: ms
        ? "Konsep klinik gigi di KL. Nak jumpa dentist lepas kerja? Tengok waktu buka, check harga dan terus booking dekat WhatsApp. Boleh baca dalam BM atau English."
        : "An evening dentist in Kuala Lumpur. It is not a real clinic and not a client. The site puts opening hours, prices and WhatsApp booking first, in English and Bahasa Melayu.",
      links: ms
        ? [
            { href: "/concept/senjadental/ms", label: "Buka konsep ini", lang: "ms" },
            { href: "/concept/senjadental", label: "English", lang: "en" },
          ]
        : [
            { href: "/concept/senjadental", label: "See the concept", lang: "en" },
            { href: "/concept/senjadental/ms", label: "Bahasa Melayu", lang: "ms" },
          ],
      shot: "/images/work/senja-dental-phone.png",
      alt: ms
        ? "Paparan telefon untuk konsep Senja Dental, dengan waktu buka sampai 10 malam"
        : "The Senja Dental concept on a phone: Open till 10pm, with a note that it is a concept project and not a real clinic",
      video: "/videos/work/senja-dental-phone.mp4",
    },
    {
      name: "Tarik Lagi",
      trade: ms ? "Makan minum" : "Food and drink",
      text: ms
        ? "Gerai teh tarik rekaan kami. Pilih satu daripada enam minuman, tekan WhatsApp, order dah siap taip."
        : "A teh tarik stall. It is not a real stall and not a client. One page shows six drinks with their prices, and the WhatsApp button writes the order for the customer.",
      links: [{ href: "/concept/tariklagi", label: ms ? "Buka konsep ini" : "See the concept" }],
      shot: "/images/work/tarik-lagi-phone.png",
      alt: ms
        ? "Website konsep Tarik Lagi pada telefon, dengan harga dan butang order dekat WhatsApp"
        : "The Tarik Lagi concept on a phone: Teh tarik, pulled long, from RM 3.00, with an Order on WhatsApp button",
    },
    {
      name: "Halus",
      trade: ms ? "Jenama produk" : "Product brand",
      text: ms
        ? "Halus ni jenama pisau dapur rekaan kami. Pusing pisau gyuto dalam 3D. Boleh zoom sampai nampak urat kayu kat handle."
        : "A 3D study of a 210 mm gyuto for Halus, our fictional kitchen knife brand. Drag to rotate the knife or zoom in to see the grain of its wooden handle.",
      links: [{ href: "/concept/halus", label: ms ? "Tengok pisau dalam 3D" : "Explore the knife in 3D" }],
      shot: "/images/work/halus-phone.png",
      alt: ms
        ? "Pisau gyuto Halus dengan bilah satin dan handle kayu lapan segi"
        : "The Halus gyuto with a satin steel blade and an eight-sided wooden handle",
    },
  ];
}

export const CONCEPTS = getConcepts("en");
