import { PrivacyContent, privacyMetadata } from "@/components/site/PrivacyContent";

export const metadata = privacyMetadata("en");

export default function Page() {
  return <PrivacyContent locale="en" />;
}
