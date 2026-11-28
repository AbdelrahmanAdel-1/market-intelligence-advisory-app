import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "NLP quality" };

export default function NlpQualityPage() {
  return <ComingSoon title="NLP quality" description="How the NLP layer is certified before it is used, against the pass conditions fixed in advance." />;
}
