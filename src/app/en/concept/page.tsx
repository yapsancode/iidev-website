import { ConceptContent, conceptMetadata } from "@/components/site/ConceptContent";

export const metadata = conceptMetadata("en");

export default function Page() {
  return <ConceptContent locale="en" />;
}
