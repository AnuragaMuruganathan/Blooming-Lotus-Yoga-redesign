"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { Leaf, Play, Sun } from "lucide-react";
import { awards, site, yaBadges } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { LotusIcon, Stars } from "@/components/ui/BrandIcons";
import { Parallax } from "@/components/ui/Parallax";

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const pillarIcons = [LotusIcon, Sun, Leaf];
// RYS 200 leads, then the awards — the strongest proof in the fewest badges
const badges = [yaBadges[0], ...awards.slice(1)];

export function Hero() {

  return (
    <section className="relative isolate overflow-hidden bg-jungle text-white">
      <Parallax className="absolute inset-0 -z-10" amount={6}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Image
            src="/images/yoga-resort-ubud.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
          {/* The photo defocused toward the edges — a shallow depth of field framing the resort, without a second download */}
          <div
            aria-hidden
            className="absolute inset-0 backdrop-blur-[14px] [mask-image:radial-gradient(ellipse_70%_68%_at_50%_48%,transparent_55%,black_92%)]"
          />
        </motion.div>
      </Parallax>
      {/* Shade behind the centred card, the foot for the awards, and soften the corners */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_65%_at_50%_50%,rgb(30_42_34/0.4),transparent_80%),linear-gradient(180deg,transparent_70%,rgb(30_42_34/0.45)),radial-gradient(ellipse_at_center,transparent_55%,rgb(20_28_22/0.35))]"
      />

      <div className="container-x relative flex min-h-[100svh] flex-col items-center justify-center gap-4 pb-6 pt-24 sm:gap-6 sm:pb-10 xl:max-w-[1360px] xl:pb-12">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09, delayChildren: 0.2 }}
          className="glass relative w-full max-w-[700px] rounded-[32px] bg-[rgb(48_60_46/0.45)] px-6 py-7 backdrop-blur-[24px] backdrop-saturate-150 sm:px-11 sm:py-10"
        >
          <motion.h1 variants={rise} className="font-serif">
            <span className="block text-[clamp(2.9rem,min(6.8vw,10.5svh),5.6rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              Blooming
              <br />
              Lotus Yoga
            </span>
            <span className="mt-5 block max-w-[34ch] text-[clamp(1.3rem,2vw,1.8rem)] font-normal leading-[1.2] tracking-[0.005em] text-white/90">
              Heart-Based, Holistic Yoga School <br className="hidden sm:block" />
              &amp; Lifelong Community
            </span>
          </motion.h1>

          <motion.ul
            variants={rise}
            aria-label="Our promise"
            className="mt-6 hidden grid-cols-3 divide-x divide-white/20 border-t border-white/20 pt-5 sm:mt-8 sm:grid sm:pt-7"
          >
            {site.pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              const [first, ...rest] = p.split(" ");
              return (
                <li
                  key={p}
                  className="flex flex-col items-start gap-3 px-3 first:pl-0 last:pr-0 sm:flex-row sm:items-center sm:px-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 text-amber shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] sm:size-12">
                    <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm leading-snug text-white/90">
                    {first}
                    <br />
                    {rest.join(" ")}
                  </span>
                </li>
              );
            })}
          </motion.ul>

          <motion.div variants={rise} className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-5">
            <Button href="#programs">Explore Retreats &amp; Trainings</Button>
            <a
              href="#film"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-white/50 py-1.5 pl-1.5 pr-7 text-[0.95rem] font-bold transition-[background-color,border-color] duration-300 hover:border-white hover:bg-white/10"
            >
              <span className="grid size-10 place-items-center rounded-full border border-white/70 transition-[background-color,color] duration-300 group-hover:bg-white group-hover:text-ink">
                <Play aria-hidden className="size-4 translate-x-px fill-current" />
              </span>
              Watch the Film
            </a>
          </motion.div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
          className="glass flex w-fit max-w-full flex-wrap items-center gap-x-6 gap-y-3 rounded-[28px] bg-[rgb(48_60_46/0.45)] px-5 py-3 backdrop-blur-[24px] sm:rounded-full sm:px-7 xl:gap-x-5 xl:px-6"
        >
          <ul aria-label="Accreditation and awards" className="flex items-center gap-4">
            {badges.map((a) => (
              <li key={a.src}>
                <Image
                  src={a.src}
                  alt={a.alt}
                  width={112}
                  height={112}
                  // The navy RYS seal vanishes on dark glass, so it reads as a white line mark
                  className={`size-12 object-contain sm:size-14 xl:size-12 ${a === yaBadges[0] ? "brightness-0 invert" : ""}`}
                />
              </li>
            ))}
          </ul>
          <span aria-hidden className="hidden h-10 w-px bg-white/25 sm:block" />
          <dl className="flex items-center gap-7 xl:gap-5">
            {["Google", "TripAdvisor"].map((r) => (
              <div key={r} className="flex items-center gap-2.5">
                <dt className="sr-only">{r} rating</dt>
                <dd className="text-[1.6rem] font-bold leading-none">
                  4.9<span className="sr-only"> out of 5</span>
                </dd>
                <dd className="text-[0.8125rem] leading-tight">
                  <Stars />
                  <span className="mt-0.5 block text-white/80">{r}</span>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
