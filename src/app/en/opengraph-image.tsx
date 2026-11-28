import { shareImage } from "@/components/site/share-image";

export const alt = "IIDev Studio — Custom business systems, web apps, AI and automation in Malaysia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage("en");
}
