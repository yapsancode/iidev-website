import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SitePage } from "@/components/site/chrome";
import { localizedMetadata, localePath, type Locale } from "@/lib/locale";
import { SalesWalkthrough } from "./SalesWalkthrough";
import styles from "./sales-system.module.css";

const copy = {
  en: {
    back: "Systems we’ve built",
    title: "How we handle an enquiry",
    intro: "Follow a workshop’s booking question from our website to a reply that’s ready for a founder to review.",
  },
  ms: {
    back: "Sistem yang kami dah bina",
    title: "Macam mana kami urus pertanyaan",
    intro: "Tengok apa yang berlaku bila Aina tanya melalui website kami tentang tempahan bengkel, sampai founder semak draf balasan.",
  },
};

export function salesSystemMetadata(locale: Locale): Metadata {
  const { title, intro } = copy[locale];
  return localizedMetadata({ title, description: intro }, "/work/sales-system", locale);
}

export function SalesSystemPage({ locale }: { locale: Locale }) {
  const { back, title, intro } = copy[locale];
  return (
    <SitePage locale={locale}>
      <div className={`wrap ${styles.page}`}>
        <header className={styles.intro}>
          <Link className="link link-line" href={localePath("/#our-systems", locale)}>
            <ArrowLeft size={16} aria-hidden="true" /> {back}
          </Link>
          <h1 className="display">{title}</h1>
          <p>{intro}</p>
        </header>
        <SalesWalkthrough locale={locale} />
      </div>
    </SitePage>
  );
}
