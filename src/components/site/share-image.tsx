import type { Locale } from "@/lib/locale";
import { ImageResponse } from "next/og";

export function shareImage(locale: Locale) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          backgroundImage:
            "radial-gradient(circle at 18% 18%, rgba(16,185,129,0.18), transparent 45%), radial-gradient(circle at 85% 90%, rgba(79,70,229,0.18), transparent 45%)",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#FFFFFF" }}>
            IIDev Studio
          </div>
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 12,
              backgroundColor: "#10B981",
              marginLeft: 6,
              marginTop: 18,
            }}
          />
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              maxWidth: 950,
            }}
          >
            {locale === "ms" ? "Software untuk bisnes anda." : "Custom business systems and web apps."}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#A3A3A3",
              marginTop: 28,
            }}
          >
            {locale === "ms" ? "Kami bina sistem dan web app untuk automate kerja team anda." : "A software studio in Malaysia working with AI and automation."}
          </div>
        </div>

        {/* Footer strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 26,
            color: "#10B981",
            fontWeight: 600,
            letterSpacing: "0.04em",
          }}
        >
          iidevstudio.com
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
