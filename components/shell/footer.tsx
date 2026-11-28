import Image from "next/image";
import Link from "next/link";
import finairaDark from "@/public/brand/finaira-logo-white.png";
import finairaLight from "@/public/brand/finaira-logo.png";

/** The ONLY place the Finaira logo appears (CLAUDE.md branding rule). */
function SponsorLogo() {
  return (
    <span className="flex items-center gap-2 text-[12px] text-muted-foreground">
      Sponsored by
      <Image src={finairaLight} alt="Finaira" height={18} className="h-[18px] w-auto opacity-70 dark:hidden" />
      <Image src={finairaDark} alt="Finaira" height={18} className="hidden h-[18px] w-auto opacity-70 dark:block" />
    </span>
  );
}

export function Footer() {
  return (
    <footer className="flex min-h-12 flex-wrap items-center gap-x-6 gap-y-2 border-t border-border px-6 py-3 text-[12px] text-muted-foreground">
      <span>Market Intelligence &amp; Advisory — graduation research project</span>
      <nav aria-label="Footer" className="flex gap-4">
        <Link href="/methodology" className="hover:text-foreground">
          Methodology
        </Link>
        <Link href="/data-universe" className="hover:text-foreground">
          Data notes
        </Link>
      </nav>
      <span className="ml-auto">
        <SponsorLogo />
      </span>
    </footer>
  );
}
