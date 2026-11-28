import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";
import { StudioDocument } from "@/components/site/StudioDocument";
import "@/components/site/site.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Page ni tak jumpa | IIDev Studio",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <StudioDocument locale="ms">
      <main className="site">
        <div className="wrap notfound">
          <div>
            <p className="page-kicker">IIDev Studio · 404</p>
            <h1 className="display page-title">Page ni tak jumpa.</h1>
          </div>
          <p>Cuba check alamat atau balik ke homepage.</p>
          <div className="notfound-actions">
            <Link href="/" className="btn">Balik ke homepage</Link>
            <Link href="/en" className="link link-line" lang="en">English homepage</Link>
          </div>
        </div>
      </main>
    </StudioDocument>
  );
}
