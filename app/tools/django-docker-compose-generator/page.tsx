import { ComposeGenerator } from "@/components/tools/ComposeGenerator";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";

export const metadata = toolMetadata("django-docker-compose-generator");

export default function Page() {
  return (
    <ToolPage slug="django-docker-compose-generator">
      <ComposeGenerator />
    </ToolPage>
  );
}
