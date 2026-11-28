import { ServiceContent, serviceMetadata } from "@/components/services/WebsitePackage";

export const metadata = serviceMetadata("growth-retainer", "ms");

export default function Page() {
  return <ServiceContent slug="growth-retainer" locale="ms" />;
}
