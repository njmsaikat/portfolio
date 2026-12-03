import { CronExplainer } from "@/components/tools/CronExplainer";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";

export const metadata = toolMetadata("cron-expression-explainer");

export default function Page() {
  return (
    <ToolPage slug="cron-expression-explainer">
      <CronExplainer />
    </ToolPage>
  );
}
