"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/content/faqs";

export function Accordion({ items, tone = "light" }: { items: Faq[]; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const dark = tone === "dark";

  return (
    <ul className={`divide-y ${dark ? "divide-white/15 border-white/15" : "divide-line border-line"} border-y`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        const panel = `${base}-p${i}`;
        return (
          <li key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-5 py-3.5 text-left text-base font-bold leading-snug sm:text-[1.05rem]"
              >
                {f.q}
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300 ${
                    isOpen ? "rotate-45 bg-amber text-ink" : dark ? "bg-white/10" : "bg-sand"
                  }`}
                >
                  <Plus aria-hidden className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panel}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-[60ch] pb-5 pr-12 ${dark ? "text-white/75" : "text-ink-soft"}`}>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
