import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Rankings" };

export default function RankingsPage() {
  return <ComingSoon title="Rankings" description="Every EGX100 member at a rebalance date, scored with and without news." />;
}
