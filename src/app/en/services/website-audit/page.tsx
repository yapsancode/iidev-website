import { ServiceContent, serviceMetadata } from "@/components/services/WebsitePackage";

export const metadata = serviceMetadata("website-audit", "en");

export default function Page() {
  return <ServiceContent slug="website-audit" locale="en" />;
}
