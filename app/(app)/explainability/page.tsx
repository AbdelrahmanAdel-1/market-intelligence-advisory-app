import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Explainability" };

export default function ExplainabilityPage() {
  return <ComingSoon title="Explainability" description="Which features drive the ranking, how much of it is news, and why a stock ranks where it does." />;
}
