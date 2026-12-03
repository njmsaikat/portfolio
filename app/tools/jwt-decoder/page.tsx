import { JwtDecoder } from "@/components/tools/JwtDecoder";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";

export const metadata = toolMetadata("jwt-decoder");

export default function Page() {
  return (
    <ToolPage slug="jwt-decoder">
      <JwtDecoder />
    </ToolPage>
  );
}
