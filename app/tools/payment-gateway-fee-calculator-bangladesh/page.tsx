import { FeeCalculator } from "@/components/tools/FeeCalculator";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";

export const metadata = toolMetadata("payment-gateway-fee-calculator-bangladesh");

export default function Page() {
  return (
    <ToolPage slug="payment-gateway-fee-calculator-bangladesh">
      <FeeCalculator />
    </ToolPage>
  );
}
