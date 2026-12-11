import { renderOgImage } from "@/lib/og";
import { getDictionary } from "@/content";

export const alt = getDictionary("pt").meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("pt");
}
