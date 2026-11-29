import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Send } from "lucide-react";
import { localePath, type Locale } from "@/lib/locale";
import { homeCopy } from "./copy";
import styles from "./SystemsShowcase.module.css";

function AlbumMessage() {
  return (
    <div className={styles.message}>
      <Image src="/images/work/haul-album.webp" alt="" width={320} height={180} unoptimized />
      <span>#haul</span>
    </div>
  );
}

export function SystemsShowcase({ locale }: { locale: Locale }) {
  const { work } = homeCopy[locale];

  return (
    <section className={styles.systems} aria-labelledby="our-systems">
      <h2 id="our-systems" className={`display ${styles.heading}`}>{work.systems}</h2>
      <div className={styles.stories}>
        <article data-reveal>
          <div className={`${styles.stage} ${styles.albumStage}`} role="img" aria-label={work.albumAlt}>
            <div className={styles.flow} aria-hidden="true">
              <div className={styles.chat}>
                <div className={styles.app}><Phone size={16} /> WhatsApp</div>
                <AlbumMessage />
              </div>
              <ArrowRight size={18} />
              <div className={`${styles.chat} ${styles.telegram}`}>
                <div className={styles.app}><Send size={16} /> Telegram</div>
                <div className={styles.topic}># Daily haul</div>
                <AlbumMessage />
              </div>
            </div>
          </div>
          <h3 className={`display ${styles.title}`}>{work.albumTitle}</h3>
          <p className={styles.summary}>{work.albumIntro} <code>#haul</code> {work.albumEnd}</p>
        </article>
        <article className={styles.salesStory} data-reveal>
          <div className={`${styles.stage} ${styles.salesStage}`}>
            <div className={styles.sheet}>
              <div className={styles.sheetHeader}><b>{work.inbox}</b><span>{work.sample}</span></div>
              <p className={`display ${styles.subject}`}>{work.subject}</p>
              <p>“{work.enquiry}”</p>
              <div className={styles.draft}>
                <strong>{work.draftStatus}</strong>
                <p>{work.reply}</p>
              </div>
            </div>
          </div>
          <h3 className={`display ${styles.title}`}>{work.salesTitle}</h3>
          <p className={styles.summary}>{work.salesText}</p>
          <Link className={`link link-line ${styles.detailLink}`} href={localePath("/work/sales-system", locale)}>
            {work.salesLink} <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </article>
      </div>
    </section>
  );
}
