import { SecretKeyGenerator } from "@/components/tools/SecretKeyGenerator";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";

export const metadata = toolMetadata("django-secret-key-generator");

export default function Page() {
  return (
    <ToolPage slug="django-secret-key-generator">
      <SecretKeyGenerator />
    </ToolPage>
  );
}
