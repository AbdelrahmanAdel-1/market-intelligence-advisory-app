"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { NAV_GROUPS, WORKSPACE_NAV } from "./nav";

export interface PaletteCompany {
  ticker: string;
  nameEn: string | null;
  nameAr: string | null;
  articles: number;
}

export function CommandPalette({ companies }: { companies: PaletteCompany[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-8 w-full min-w-9 max-w-[280px] items-center gap-2 rounded-lg border border-border bg-surface-1 px-2.5 text-[13px] text-muted-foreground hover:border-border-strong hover:text-foreground"
        aria-label="Search companies and pages"
      >
        <Search className="size-4 text-subtle" />
        <span className="truncate">Search companies, pages…</span>
        <kbd className="ml-auto hidden shrink-0 rounded border border-border px-1.5 font-sans text-[11px] leading-[18px] whitespace-nowrap text-subtle sm:inline">Ctrl K</kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Jump to a company or a page">
        {/* cmdk needs its <Command> root (store context); this shadcn CommandDialog doesn't add one. */}
        <Command>
          <CommandInput placeholder="Ticker, English or Arabic name, or page…" />
          <CommandList>
            <CommandEmpty>No company or page matches. Try a ticker such as COMI.</CommandEmpty>
            <CommandGroup heading="Companies">
              {companies.map((c) => (
                <CommandItem
                  key={c.ticker}
                  value={`${c.ticker} ${c.nameEn ?? ""} ${c.nameAr ?? ""}`}
                  onSelect={() => go(`/companies/${c.ticker}`)}
                >
                  <span className="num w-14 shrink-0 font-semibold">{c.ticker}</span>
                  <span className="truncate">{c.nameEn ?? ""}</span>
                  {c.nameAr && (
                    <span dir="rtl" lang="ar" className="ar ml-auto truncate text-muted-foreground">
                      {c.nameAr}
                    </span>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Pages">
              {[...NAV_GROUPS.flatMap((g) => g.items), ...WORKSPACE_NAV].map((item) => (
                <CommandItem key={item.href} value={`page ${item.label}`} onSelect={() => go(item.href)}>
                  <item.icon className="size-4 text-subtle" />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
