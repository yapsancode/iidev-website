import { ServiceContent, serviceMetadata } from "@/components/services/WebsitePackage";

export const metadata = serviceMetadata("growth-retainer", "en");

export default function Page() {
  return <ServiceContent slug="growth-retainer" locale="en" />;
}
