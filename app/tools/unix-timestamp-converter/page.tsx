import { TimestampConverter } from "@/components/tools/TimestampConverter";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";

export const metadata = toolMetadata("unix-timestamp-converter");

export default function Page() {
  return (
    <ToolPage slug="unix-timestamp-converter">
      <TimestampConverter />
    </ToolPage>
  );
}
