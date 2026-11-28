import { HomeContent, homeMetadata } from "@/components/site/HomeContent";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomeContent locale="en" />;
}
