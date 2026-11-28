import Link from "next/link";
import type { AppMeta } from "@/lib/data/schemas";
import { hrefWith, type ResearchContext } from "@/lib/context";
import { cn } from "@/lib/utils";

type Params = Record<string, string | string[] | undefined>;

/**
 * In-page selectors for the comparison. They are plain links that write the same URL
 * params as the global context bar, so the two always agree and work without JS.
 */
function Segmented({ label, options, current, href }: { label: string; options: { id: string; label: string }[]; current: string; href: (id: string) => string }) {
  return (
    <div className="grid gap-1.5">
      <span className="text-caption font-medium text-muted-foreground">{label}</span>
      <nav aria-label={label} className="flex flex-wrap gap-1">
        {options.map((o) => {
          const active = o.id === current;
          return (
            <Link
              key={o.id}
              href={href(o.id)}
              replace
              scroll={false}
              aria-current={active ? "true" : undefined}
              className={cn(
                "num inline-flex h-8 items-center rounded-md border px-2.5 text-[13px] font-medium transition-colors",
                active
                  ? "border-primary/60 bg-surface-3 text-foreground"
                  : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
            >
              {o.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

const PERIOD_SHORT: Record<string, string> = { fold1: "Fold 1", fold2: "Fold 2", fold3: "Fold 3", fold4: "Fold 4", test: "All test", train: "Training" };

export function ComparisonSelectors({ meta, ctx, params }: { meta: Pick<AppMeta, "periods" | "kOptions" | "models">; ctx: ResearchContext; params: Params }) {
  const to = (key: string) => (id: string) => hrefWith("/model-comparison", params, { [key]: id });
  const order = ["fold1", "fold2", "fold3", "fold4", "test", "train"];
  const periods = [...meta.periods].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)).map((p) => ({ id: p.id, label: PERIOD_SHORT[p.id] ?? p.label }));
  return (
    <div className="flex flex-col gap-4">
      <Segmented label="Evaluation period" options={periods} current={ctx.period} href={to("period")} />
      <Segmented label="Portfolio size (top-K)" options={meta.kOptions.map((k) => ({ id: String(k), label: String(k) }))} current={String(ctx.k)} href={to("k")} />
      <Segmented label="Ranking model" options={meta.models} current={ctx.model} href={to("model")} />
      <p className="text-caption text-muted-foreground">Both models see the same universe and rebalance dates. Only the news features differ.</p>
    </div>
  );
}
