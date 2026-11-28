import type { Metadata } from "next";
import "./internal.css";
import { StudioDocument, documentMetadata } from "@/components/site/StudioDocument";

export const metadata: Metadata = {
  ...documentMetadata,
  title: { default: "Sales", template: "%s | IIDev Sales" },
  robots: { index: false, follow: false, nocache: true },
};

export default function InternalRootLayout({ children }: { children: React.ReactNode }) {
  return <StudioDocument locale="en"><div className="internal-os min-h-screen font-os">{children}</div></StudioDocument>;
}
