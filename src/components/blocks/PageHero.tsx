"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Parallax } from "@/components/ui/Parallax";

const ease = [0.22, 1, 0.36, 1] as const;

export function PageHero({
  image,
  title,
  pillars,
  facts,
  actions,
  short = false,
  position = "center",
}: {
  image: string;
  title: ReactNode;
  pillars?: string[];
  facts?: { value: string; label: string }[];
  actions?: ReactNode;
  short?: boolean;
  position?: string;
}) {
  return (
    <section className={`relative flex items-end text-white ${short ? "min-h-[64svh]" : "min-h-[88svh]"}`}>
      <Parallax className="absolute inset-0" amount={14}>
        <Image src={image} alt="" fill preload sizes="100vw" quality={85} className="object-cover" style={{ objectPosition: position }} />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-jungle/90 via-jungle/35 to-jungle/30" />

      <div className="container-x relative grid gap-6 pb-10 pt-32 md:pb-14 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <h1 className="display max-w-[16ch]">{title}</h1>
          {pillars && (
            <p className="mt-5 flex flex-col gap-x-3 gap-y-1 text-base font-light text-white/90 sm:flex-row sm:flex-wrap sm:items-center sm:text-lg">
              {pillars.map((p, i) => (
                <span key={p} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="hidden size-1.5 rounded-full bg-amber sm:block" />}
                  {p}
                </span>
              ))}
            </p>
          )}
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
        </motion.div>

        {facts && (
          <motion.dl
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="glass grid grid-cols-3 divide-x divide-white/20 rounded-[var(--radius-organic)] py-5"
          >
            {facts.map((f) => (
              <div key={f.label} className="px-2 text-center sm:px-5">
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-[clamp(1.35rem,2.6vw,2.1rem)] font-bold leading-none">{f.value}</dd>
                <dd className="mt-2 text-[0.8125rem] font-light uppercase tracking-[0.04em] text-white/80 sm:tracking-[0.1em]">
                  {f.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>
    </section>
  );
}
