import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Watchlists" };

export default function WatchlistsPage() {
  return <ComingSoon title="Watchlists" description="Named lists of companies to follow." />;
}
