"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, Pencil, Send } from "lucide-react";
import type { Locale } from "@/lib/locale";
import styles from "./sales-system.module.css";

const steps = {
  en: [
    {
      name: "Enquiry", source: "Website enquiry", stamp: "09:12",
      title: "A question from Aina",
      message: "“We take workshop bookings on WhatsApp. Can you help us see which slots are still free?”",
      status: "Saved to the sales dashboard",
    },
    {
      name: "Telegram alert", source: "Telegram · Studio alerts", stamp: "09:12",
      title: "New enquiry received",
      message: "Aina asked about workshop bookings. “Can you help us see which slots are still free?”",
      status: "Founders notified",
    },
    {
      name: "Draft reply", source: "AI-assisted reply", stamp: "Draft",
      title: "Ready for review",
      message: "“Hi Aina, how do you check which slots are free today? Could you walk us through a recent booking?”",
      status: "A founder reviews the reply before sending",
    },
  ],
  ms: [
    {
      name: "Pertanyaan", source: "Borang website", stamp: "09:12",
      title: "Soalan daripada Aina",
      message: "“Kami ambil tempahan bengkel melalui WhatsApp. Boleh bantu kami tengok slot mana yang masih kosong?”",
      status: "Disimpan dalam dashboard sales",
    },
    {
      name: "Alert Telegram", source: "Telegram · Alert studio", stamp: "09:12",
      title: "Pertanyaan baharu",
      message: "Aina tanya pasal tempahan bengkel. “Boleh bantu kami tengok slot mana yang masih kosong?”",
      status: "Founder dah dapat alert",
    },
    {
      name: "Draf balasan", source: "Balasan dengan bantuan AI", stamp: "Draf",
      title: "Sedia untuk disemak",
      message: "“Hai Aina, sekarang macam mana Aina semak slot yang masih kosong? Boleh cerita macam mana Aina urus satu tempahan baru-baru ni?”",
      status: "Founder semak balasan sebelum hantar",
    },
  ],
};

const icons = [Mail, Send, Pencil];

export function SalesWalkthrough({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const example = steps[locale];
  const step = example[active];
  const Icon = icons[active];
  return (
    <div className={styles.walkthrough}>
      <fieldset className={styles.steps}>
        <legend className={styles.caption}>
          {locale === "ms" ? "Contoh rekaan" : "Fictional example"}
        </legend>
        {example.map((item, index) => (
          <label className={styles.step} key={item.name}>
            <input
              type="radio" name="walkthrough-step" className="sr-only"
              checked={active === index} onChange={() => setActive(index)}
              aria-controls="sales-example"
            />
            <span className={styles.number} aria-hidden="true">0{index + 1}</span>
            {item.name}
            {active === index && <ArrowUpRight size={16} aria-hidden="true" />}
          </label>
        ))}
      </fieldset>
      <div className={styles.stage}>
        <div className={styles.stageHeader}>
          <span className={styles.caption}>{locale === "ms" ? "Tempahan bengkel" : "Workshop bookings"}</span>
          <span className={styles.number} aria-hidden="true">0{active + 1} / 03</span>
        </div>
        <article id="sales-example" className={styles.sheet} aria-live="polite" aria-atomic="true">
          <div className={styles.sheetHeader}>
            <span className={styles.glyph}><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
            <strong>{step.source}</strong>
            <small>{step.stamp}</small>
          </div>
          <h2 className="display">{step.title}</h2>
          <p>{step.message}</p>
          <footer>{step.status}</footer>
        </article>
      </div>
    </div>
  );
}
