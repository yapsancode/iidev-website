import { ServiceContent, serviceMetadata } from "@/components/services/WebsitePackage";

export const metadata = serviceMetadata("web-presence", "ms");

export default function Page() {
  return <ServiceContent slug="web-presence" locale="ms" />;
}
