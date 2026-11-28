import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Company" };

/** Placeholder so links from other pages resolve; the detail view is built in Phase 3.5. */
export default function CompanyDetailPage() {
  return <ComingSoon title="Company detail" description="Price with news markers, sentiment dynamics, events, rank history and the company's articles." />;
}
