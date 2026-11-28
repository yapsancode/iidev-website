import { ServiceContent, serviceMetadata } from "@/components/services/BusinessSystem";

export const metadata = serviceMetadata("ms");

export default function Page() {
  return <ServiceContent locale="ms" />;
}
