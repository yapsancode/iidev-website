import { PrivacyContent, privacyMetadata } from "@/components/site/PrivacyContent";

export const metadata = privacyMetadata("ms");

export default function Page() {
  return <PrivacyContent locale="ms" />;
}
