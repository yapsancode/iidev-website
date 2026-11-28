"use client";

import type { FormEvent } from "react";
import type { Locale } from "@/lib/locale";
import { WHATSAPP_URL } from "@/lib/site-config";

/**
 * The closing sentence has a gap in it, and the gap is the form. The visitor
 * fills in their business and WhatsApp opens with the first message already
 * written, the same idea as the booking button we build for clients.
 *
 * Without JavaScript the form still opens WhatsApp, with only the typed words
 * as the message.
 */
export function BlankSentence({ locale }: { locale: Locale }) {
  const ms = locale === "ms";
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const business = String(new FormData(event.currentTarget).get("text") ?? "").trim();
    if (!business) return;

    const message = ms
      ? `Hi, saya urus ${business}. Ada satu kerja yang team saya masih buat manual. Nak tanya kalau boleh automate.`
      : `Hi IIDev Studio, I run ${business}. I'd like to talk about a project for my team.`;
    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form action={WHATSAPP_URL} method="get" target="_blank" onSubmit={handleSubmit}>
      <h2 className="display blank-sentence" data-reveal>
        <span>
          {ms ? "Saya urus" : "I run"}{" "}
          <input
            type="text"
            name="text"
            required
            maxLength={80}
            autoComplete="organization"
            placeholder={ms ? "kedai printing kat Bangi" : "a dental clinic in Bangi"}
            aria-label={ms ? "Bisnes dan kawasan anda" : "Your business and area"}
          />
        </span>
        <span>
          {ms ? "Sambung dekat" : "Let’s"}{" "}
          <button type="submit" aria-label={ms ? "Sambung dekat WhatsApp" : "Let’s talk on WhatsApp"}>
            {ms ? "WhatsApp" : "talk"}
          </button>
        </span>
      </h2>
      <p className="blank-note" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
        {ms
          ? "Mesej dah siap taip. Boleh edit dulu sebelum hantar."
          : "This opens WhatsApp with your first message already written. You’ll speak directly with a founder."}
      </p>
    </form>
  );
}
