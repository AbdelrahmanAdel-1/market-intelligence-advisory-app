import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Alerts" };

export default function AlertsPage() {
  return <ComingSoon title="Alerts" description="Rules that notify you when ranks or news signals change." />;
}
