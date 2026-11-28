import { AboutContent, aboutMetadata } from "@/components/site/AboutContent";

export const metadata = aboutMetadata("ms");

export default function Page() {
  return <AboutContent locale="ms" />;
}
