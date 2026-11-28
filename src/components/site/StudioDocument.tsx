import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "@/app/globals.css";
import type { Locale } from "@/lib/locale";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  ORGANIZATION_ID,
  SITE_URL,
  WHATSAPP_DISPLAY,
  absoluteUrl,
} from "@/lib/site-config";
import { StampObserver } from "@/components/ui/StampObserver";
import { ThemeProvider } from "@wrksz/themes/next";

// Mapped to Tailwind's font-sans in globals.css (@theme).
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Home page faces (see components/home/home.css). Self-hosted, from Fontshare.
const gambarino = localFont({
  src: "../../fonts/Gambarino-Regular.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-gambarino",
});

const generalSans = localFont({
  src: [
    { path: "../../fonts/GeneralSans-Regular.woff2", weight: "400" },
    { path: "../../fonts/GeneralSans-Medium.woff2", weight: "500" },
  ],
  display: "swap",
  variable: "--font-general-sans",
});

const studioTitle = `${BRAND_NAME} | Custom Software & Automation in Malaysia`;
const studioDescription =
  "IIDev Studio builds custom business systems and web apps in Malaysia. We use AI and automation to help teams track enquiries, connect tools, and cut repeat work.";

export const documentMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.webmanifest",
  title: {
    default: studioTitle,
    template: `%s | ${BRAND_NAME}`,
  },
  description: studioDescription,
  keywords: [
    "custom business software Malaysia",
    "web app development Malaysia",
    "business automation Malaysia",
    "AI integration Malaysia",
    BRAND_NAME,
  ],
  authors: [{ name: BRAND_NAME }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: studioTitle,
    description: studioDescription,
    url: "/",
    siteName: BRAND_NAME,
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: studioTitle,
    description: studioDescription,
    creator: "@iidevstudio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function organizationData(locale: Locale) {
  const description = locale === "ms" ? "IIDev Studio bina sistem bisnes dan web app di Malaysia untuk automate kerja harian." : studioDescription;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: BRAND_NAME,
        url: SITE_URL,
        email: CONTACT_EMAIL,
        telephone: WHATSAPP_DISPLAY,
        description,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/logo-512.png"),
          width: 512,
          height: 512
        },
        founder: [
          {
            "@type": "Person",
            name: "Imran Ariff",
            jobTitle: "Co-Founder & Tech Lead"
          },
          {
            "@type": "Person",
            name: "Isyraf Afifi",
            jobTitle: "Co-Founder & Product"
          }
        ],
        address: {
          "@type": "PostalAddress",
          addressCountry: "MY"
        },
        areaServed: {
          "@type": "Country",
          name: "Malaysia"
        },
        sameAs: ["https://www.linkedin.com/company/iidevstudio"]
      },
      {
        "@type": "ProfessionalService",
        "@id": absoluteUrl("/#service"),
        name: BRAND_NAME,
        url: SITE_URL,
        image: absoluteUrl("/logo-512.png"),
        priceRange: "RM 500 – RM 15,000",
        telephone: WHATSAPP_DISPLAY,
        email: CONTACT_EMAIL,
        description,
        address: {
          "@type": "PostalAddress",
          addressCountry: "MY"
        },
        areaServed: {
          "@type": "Country",
          name: "Malaysia"
        },
        provider: {
          "@id": ORGANIZATION_ID
        },
        sameAs: ["https://www.linkedin.com/company/iidevstudio"]
      }
    ]
  };
}

export function StudioDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale === "ms" ? "ms-MY" : "en-MY"} suppressHydrationWarning className={`${inter.variable} ${gambarino.variable} ${generalSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white font-sans antialiased">
        {/* Organization / Brand schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationData(locale)),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <StampObserver />
        </ThemeProvider>

      </body>
    </html>
  );
}
