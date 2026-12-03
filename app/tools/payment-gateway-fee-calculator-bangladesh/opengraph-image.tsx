import { findTool } from "@/data/tools";
import { renderOgImage, ogContentType, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Free tool by Saikat Roy";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({ eyebrow: "Free tool · Saikat Roy", title: findTool("payment-gateway-fee-calculator-bangladesh")!.headline });
}
