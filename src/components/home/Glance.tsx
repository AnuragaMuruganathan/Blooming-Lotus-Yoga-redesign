import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { links } from "@/content/site";

const facts = [
  { value: "US$2,490", label: "All-inclusive. No hidden fees." },
  { value: "21 & 23", label: "Day immersive courses" },
  { value: "For Life", label: "Free re-attendance for graduates" },
  { value: <Counter to={18} />, label: "Students max per course" },
  { value: "All Levels", label: "No teaching experience needed" },
  { value: "5 Gifts", label: "Pickup · massage · beach trip · manuals · books" },
  { value: "RYS 200", label: "Yoga Alliance & YACEP certified", href: links.yogaAlliance },
];

export function Glance() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeader
          title="At a Glance"
          text="A Yoga Alliance certified teacher training in the Ubud jungle — with everything included."
        />
        <Stagger className="grid grid-cols-2 gap-tile lg:auto-rows-[clamp(132px,21svh,190px)] lg:grid-cols-6">
          <StaggerItem className="relative col-span-2 min-h-[320px] overflow-hidden rounded-[var(--radius-organic)] text-white lg:row-span-2 lg:min-h-0">
            <Image
              src="/images/yoga-teacher.jpg"
              alt="Students studying together in the shala"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jungle/85 via-jungle/20 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
              <p className="text-[clamp(3rem,min(6vw,9svh),5rem)] font-bold leading-none">
                <Counter to={225} /> <span className="text-[0.4em]">hrs</span>
              </p>
              <p className="mt-2 max-w-[34ch] font-light text-white/90">
                200-hr Yoga Alliance training + 25-hr meditation certificate
              </p>
              <ul className="mt-4 flex flex-wrap gap-tile text-sm">
                {["Hatha", "Vinyasa", "Restorative / Yin", "Yoga Nidra"].map((s) => (
                  <li key={s} className="glass rounded-full px-3 py-1">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Phones: facts swipe two at a time; from md up the wrapper dissolves into the grid */}
          <div className="rail rail-half col-span-2 md:contents">
            {facts.map((f) => {
              const inner = (
                <>
                  <span className="block text-[clamp(1.5rem,2vw,2rem)] font-bold leading-none">{f.value}</span>
                  <span className="mt-2 block text-[0.9rem] leading-snug text-ink-soft">{f.label}</span>
                </>
              );
              return (
                <StaggerItem key={f.label} className="h-full">
                  {f.href ? (
                    <a
                      href={f.href}
                      target="_blank"
                      rel="noopener"
                      className="card flex h-full flex-col justify-between p-4 transition-colors hover:border-amber sm:p-5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="card flex h-full flex-col justify-between p-4 sm:p-5">{inner}</div>
                  )}
                </StaggerItem>
              );
            })}

            <StaggerItem className="h-full">
              <Link
                href="/yoga-teacher-training#dates"
                className="group flex h-full min-h-[132px] flex-col justify-between rounded-[var(--radius-organic)] bg-amber p-4 text-ink transition-colors hover:bg-amber-hover sm:p-5"
              >
                <ArrowUpRight
                  aria-hidden
                  className="size-8 self-end transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
                <span className="text-lg font-bold leading-tight">Choose Your Training Dates</span>
              </Link>
            </StaggerItem>
          </div>
        </Stagger>
      </div>
    </section>
  );
}
