"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

export function Faq({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number | null }) {
  return (
    <Accordion.Root type="single" collapsible defaultValue={defaultOpen === null ? undefined : `i${defaultOpen}`} className="border-t border-rule">
      {items.map((it, i) => (
        <Accordion.Item key={i} value={`i${i}`} className="border-b border-rule">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-start justify-between gap-6 py-5 text-left">
              <span className="font-display text-[1.08rem] font-semibold text-ink leading-snug">{it.q}</span>
              <span className="mt-0.5 grid place-items-center size-7 shrink-0 rounded-full ring-1 ring-rule text-ink transition-all group-hover:ring-ink group-data-[state=open]:rotate-45 group-data-[state=open]:bg-ink group-data-[state=open]:text-white group-data-[state=open]:ring-ink">
                <Plus className="size-4" aria-hidden />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=open]:animate-[acc-down_.22s_ease-out] data-[state=closed]:animate-[acc-up_.18s_ease-in]">
            <p className="pb-6 pr-12 leading-relaxed max-w-[72ch]">{it.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
