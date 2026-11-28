import { StudioDocument, documentMetadata } from "@/components/site/StudioDocument";

export const metadata = documentMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <StudioDocument locale="en">{children}</StudioDocument>;
}
