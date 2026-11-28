import { ServiceContent, serviceMetadata } from "@/components/services/WebsitePackage";

export const metadata = serviceMetadata("search-ready", "en");

export default function Page() {
  return <ServiceContent slug="search-ready" locale="en" />;
}
