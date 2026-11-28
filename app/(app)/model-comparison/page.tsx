import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Model comparison" };

export default function ModelComparisonPage() {
  return <ComingSoon title="Model comparison" description="Same universe, same rebalance dates; the only difference is the news features." />;
}
