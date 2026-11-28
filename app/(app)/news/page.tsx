import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return <ComingSoon title="News" description="Real Arabic financial news from Amwal Al Ghad and Al Mal, mapped to EGX sessions." />;
}
