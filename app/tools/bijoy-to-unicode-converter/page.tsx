import { BijoyConverter } from "@/components/tools/BijoyConverter";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";
import { banglaFont } from "@/lib/fonts";

export const metadata = toolMetadata("bijoy-to-unicode-converter");

export default function Page() {
  return (
    <ToolPage slug="bijoy-to-unicode-converter">
      <BijoyConverter banglaClass={`${banglaFont.variable} font-[family-name:var(--font-bangla),var(--font-body)]`} />
    </ToolPage>
  );
}
