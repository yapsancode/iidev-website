import { SalesSystemPage, salesSystemMetadata } from "@/components/work/SalesSystemPage";

export const metadata = salesSystemMetadata("ms");

export default function Page() {
  return <SalesSystemPage locale="ms" />;
}
