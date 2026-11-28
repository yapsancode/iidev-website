import { ServiceContent, serviceMetadata } from "@/components/services/BusinessSystem";

export const metadata = serviceMetadata("en");

export default function Page() {
  return <ServiceContent locale="en" />;
}
