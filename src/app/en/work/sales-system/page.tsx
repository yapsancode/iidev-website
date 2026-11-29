import { SalesSystemPage, salesSystemMetadata } from "@/components/work/SalesSystemPage";

export const metadata = salesSystemMetadata("en");

export default function Page() {
  return <SalesSystemPage locale="en" />;
}
