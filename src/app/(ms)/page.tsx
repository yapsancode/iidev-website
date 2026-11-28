import { HomeContent, homeMetadata } from "@/components/site/HomeContent";

export const metadata = homeMetadata("ms");

export default function Page() {
  return <HomeContent locale="ms" />;
}
