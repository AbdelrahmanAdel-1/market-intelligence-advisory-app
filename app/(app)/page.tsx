import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return <ComingSoon title="Overview" description="Market pulse: portfolio vs EGX30, the news-model edge and the latest signals." />;
}
