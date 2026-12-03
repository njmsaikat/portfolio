import { renderOgImage, ogContentType, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Free developer and payment tools by Saikat Roy";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({ eyebrow: "Free tools · Saikat Roy", title: "Free tools for developers and online businesses" });
}
