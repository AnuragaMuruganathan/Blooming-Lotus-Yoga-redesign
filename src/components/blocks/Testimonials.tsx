"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";
import type { Testimonial } from "@/content/testimonials";
import { links } from "@/content/site";
import { Stars } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials({
  items,
  title = "What Students Are Saying",
  image = "/images/bali-yoga-teacher-training-5.jpg",
}: {
  items: Testimonial[];
  title?: string;
  image?: string;
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // No buttons: a swipe or an arrow key hands control to the visitor, and auto-rotation stops for good.
  const [manual, setManual] = useState(false);
  const reduce = useReducedMotion();

  // Keep rotating under reduced motion too (as a plain fade) so every quote is seen.
  useEffect(() => {
    if (paused || manual) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [paused, manual, items.length]);

  const go = (step: number) => {
    setManual(true);
    setI((n) => (n + step + items.length) % items.length);
  };

  const t = items[i];

  return (
    <section className="texture-lotus section-y section-light">
      <div className="container-x grid gap-tile lg:grid-cols-[0.9fr_1.4fr]">
        <Reveal className="flex flex-col gap-tile">
          <h2 className="h2 mb-5">{title}</h2>
          <div className="grid grid-cols-2 gap-tile">
            {[
              { label: "Google", href: links.google },
              { label: "TripAdvisor", href: links.tripadvisor },
            ].map((r) => (
              <a
                key={r.label}
                href={r.href}
                target="_blank"
                rel="noopener"
                className="card group p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-amber"
              >
                <span className="block text-[2.6rem] font-bold leading-none">4.9</span>
                <Stars className="mt-2" />
                <span className="mt-2 block text-sm text-ink-soft">
                  {r.label} <span className="text-amber-ink group-hover:underline">· Verify</span>
                </span>
              </a>
            ))}
          </div>
          <div className="relative hidden min-h-56 flex-1 overflow-hidden rounded-[var(--radius-organic)] lg:block">
            <Image src={image} alt="" fill sizes="30vw" className="object-cover" />
          </div>
        </Reveal>

        <Reveal
          delay={0.1}
          className="relative flex min-h-[340px] flex-col justify-center overflow-hidden rounded-[var(--radius-organic)] bg-jungle p-7 text-ivory sm:p-10 lg:p-12"
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Student testimonials — use the arrow keys to move between quotes"
            tabIndex={0}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className="rounded-[18px]"
          >
            <Quote aria-hidden className="size-12 text-amber" strokeWidth={1.5} />
            <div className="relative mt-6" aria-live={manual ? "polite" : "off"}>
              {/* initial={false}: the first quote renders in place, so server and client HTML agree */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1);
                  }}
                  className="cursor-grab select-none active:cursor-grabbing"
                >
                  <blockquote className="text-[clamp(1.35rem,2.4vw,2rem)] font-light leading-snug">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <Stars />
                    <span className="font-bold">{t.name}</span>
                    {t.meta && <span className="text-white/60">· {t.meta}</span>}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
