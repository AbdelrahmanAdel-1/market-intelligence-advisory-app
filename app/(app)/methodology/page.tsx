import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Methodology" };

export default function MethodologyPage() {
  return <ComingSoon title="Methodology" description="How the system works and the rules it is built by." />;
}
