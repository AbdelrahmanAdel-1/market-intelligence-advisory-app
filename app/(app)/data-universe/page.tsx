import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/coming-soon";

export const metadata: Metadata = { title: "Data & universe" };

export default function DataUniversePage() {
  return <ComingSoon title="Data & universe" description="Point-in-time index membership, the security master and real news coverage." />;
}
