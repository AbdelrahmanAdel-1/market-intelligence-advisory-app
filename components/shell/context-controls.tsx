"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useTransition } from "react";
import { CalendarClock } from "lucide-react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { resolveContext } from "@/lib/context";
import type { AppMeta } from "@/lib/data/schemas";
import { date } from "@/lib/format";
import { cn } from "@/lib/utils";

type Meta = Pick<AppMeta, "rebalances" | "defaultAsOf" | "defaultK" | "kOptions" | "models" | "periods">;

function Controls({ meta, disabled = false }: { meta: Meta; disabled?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const ctx = resolveContext(params, meta as AppMeta);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    next.set(key, value);
    startTransition(() => router.replace(`${pathname}?${next.toString()}`, { scroll: false }));
  };

  const train = meta.rebalances.filter((r) => r.split === "train");
  const test = meta.rebalances.filter((r) => r.split === "test");

  return (
    <div className={cn("flex items-center gap-2", pending && "opacity-70")} aria-busy={pending}>
      <Select value={ctx.asOf} onValueChange={(v) => set("asof", v)} disabled={disabled}>
        <SelectTrigger size="sm" className="h-8 min-w-[168px] gap-2 bg-surface-1" aria-label="As-of rebalance date">
          <CalendarClock className="size-4 text-subtle" />
          <span className="text-muted-foreground">As of</span>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" className="max-h-80">
          <SelectGroup>
            <SelectLabel>Out-of-sample test</SelectLabel>
            {[...test].reverse().map((r) => (
              <SelectItem key={r.date} value={r.date}>
                <span className="num">{date(r.date)}</span>
                <span className="ml-2 text-[12px] text-subtle">Fold {r.fold}</span>
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Training</SelectLabel>
            {[...train].reverse().map((r) => (
              <SelectItem key={r.date} value={r.date}>
                <span className="num">{date(r.date)}</span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select value={ctx.period} onValueChange={(v) => set("period", v)} disabled={disabled}>
        <SelectTrigger size="sm" className="hidden h-8 bg-surface-1 xl:flex" aria-label="Evaluation period">
          <span className="text-muted-foreground">Period</span>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {meta.periods.map((p) => (
            <SelectItem key={p.id} value={p.id}>
              {p.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={ctx.model} onValueChange={(v) => set("model", v)} disabled={disabled}>
        <SelectTrigger size="sm" className="hidden h-8 bg-surface-1 md:flex" aria-label="Ranking model">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {meta.models.map((m) => (
            <SelectItem key={m.id} value={m.id}>
              {m.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={String(ctx.k)} onValueChange={(v) => set("k", v)} disabled={disabled}>
        <SelectTrigger size="sm" className="hidden h-8 bg-surface-1 md:flex" aria-label="Portfolio size (top-K)">
          <span className="text-muted-foreground">Top</span>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {meta.kOptions.map((k) => (
            <SelectItem key={k} value={String(k)}>
              <span className="num">{k}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** As-of / period / model / K selectors. Reads the URL, so it renders inside Suspense. */
export function ContextControls({ meta }: { meta: Meta }) {
  return (
    <Suspense fallback={<div className="h-8 w-[420px] rounded-lg bg-surface-2" aria-hidden />}>
      <Controls meta={meta} />
    </Suspense>
  );
}
