import { AboutContent, aboutMetadata } from "@/components/site/AboutContent";

export const metadata = aboutMetadata("en");

export default function Page() {
  return <AboutContent locale="en" />;
}
