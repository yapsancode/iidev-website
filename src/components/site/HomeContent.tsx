import { localizedMetadata, type Locale } from "@/lib/locale";
import '@/components/home/home.css';
import { SiteMotion } from '@/components/site/SiteMotion';
import {
  HomeContact,
  HomeFaq,
  HomeFooter,
  HomeFounders,
  HomeHero,
  HomePrice,
  HomeProcess,
  HomeWork,
} from '@/components/home/sections';

export function homeMetadata(locale: Locale) {
  const ms = locale === "ms";
  return localizedMetadata({
    title: { absolute: ms ? "IIDev Studio | Software dan automasi untuk bisnes di Malaysia" : "IIDev Studio | Custom Software & Automation in Malaysia" },
    description: ms ? "Kami bina sistem dan web app ikut cara team anda bekerja. Automate booking, follow up dan kerja yang staff kena ulang tiap hari." : "IIDev Studio builds custom business systems and web apps in Malaysia. We help teams track enquiries, connect tools and automate repetitive work.",
  }, "/", locale);
}

export function HomeContent({ locale }: { locale: Locale }) {
  return (
    <div className="site home">
      <HomeHero locale={locale} />
      <main id="main">
        <HomeWork locale={locale} />
        <HomeFounders locale={locale} />
        <HomePrice locale={locale} />
        <HomeProcess locale={locale} />
        <HomeFaq locale={locale} />
        <HomeContact locale={locale} />
      </main>
      <HomeFooter locale={locale} />
      <SiteMotion />
    </div>
  );
}
