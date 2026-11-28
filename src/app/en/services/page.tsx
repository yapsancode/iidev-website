import { ServiceContent, serviceMetadata } from "@/components/services/ServiceOverview";

export const metadata = serviceMetadata("en");

export default function Page() {
  return <ServiceContent locale="en" />;
}
