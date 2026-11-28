import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Companies" };

export default function CompaniesPage() {
  return <ComingSoon title="Companies" description="All companies found in the news tags, with coverage and current rank." />;
}
