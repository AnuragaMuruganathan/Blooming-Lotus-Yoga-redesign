import Image from "next/image";
import { Check, Moon, Sun, Leaf, BookOpen, Home, Soup, Sparkles, Flower2, Flame } from "lucide-react";
import { retreats } from "@/content/programs";
import { links } from "@/content/site";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";

export function CompareRetreats() {
  return (
    <section id="retreats" className="section-y">
      <div className="container-x">
        <SectionHeader
          title="Choose Your Retreat"
          text="Both welcome complete beginners. Max 16 guests, alcohol-free and all-inclusive."
        />
        <Stagger className="rail md:grid md:gap-tile lg:grid-cols-2">
          {retreats.options.map((r, i) => (
            <StaggerItem key={r.title} className="card grid h-full overflow-hidden sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-32 sm:min-h-60">
                <Image src={r.image} alt="" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover" />
                <span className="glass absolute left-3 top-3 whitespace-nowrap rounded-full px-3 py-1 text-sm font-bold text-white">
                  {r.nights} · Starts {r.starts}
                </span>
              </div>
              <div className="flex flex-col p-5">
                <h3 className="h3">{r.title}</h3>
                <p className="mt-3 flex items-start gap-1 leading-none">
                  <span className="mt-1.5 text-sm font-bold">From US$</span>
                  <span className="text-[clamp(2.4rem,min(3.4vw,6svh),3rem)] font-bold">{r.price}</span>
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {r.perNight} · {r.dayPass}
                </p>
                <ul className="mt-3 space-y-1 text-[0.95rem]">
                  {[...retreats.included.slice(0, 4), `${r.extras} included`].map((x) => (
                    <li key={x} className="flex items-center gap-2.5">
                      <Check aria-hidden className="size-4 shrink-0 text-amber-ink" strokeWidth={3} />
                      {x}
                    </li>
                  ))}
                </ul>
                <Button href={links[r.href]} variant={i === 0 ? "outline" : "primary"} className="mt-4 self-start">
                  See Dates & Prices
                </Button>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-tile flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[var(--radius-organic)] bg-sand px-5 py-3 text-sm sm:px-6 sm:text-[0.95rem]">
          <span className="font-bold">Also included:</span>
          {retreats.included.slice(4).map((x) => (
            <span key={x} className="flex items-center gap-2">
              <Check aria-hidden className="size-4 text-amber-ink" strokeWidth={3} />
              {x}
            </span>
          ))}
          <span className="text-ink-soft lg:ml-auto">+5.6% tax · Airport transfer US$35</span>
        </Reveal>
      </div>
    </section>
  );
}

const icons = [Moon, Sparkles, Leaf, BookOpen, Home, Soup, Flower2, Flame];

export function Workshops() {
  return (
    <section className="bg-jungle text-ivory section-y">
      <div className="container-x">
        <SectionHeader
          tone="dark"
          title="Classes & Workshops"
          text="Sunrise Vinyasa to energise, gentle Sunset flow to unwind — plus workshops for life."
        />
        <Stagger className="grid grid-cols-2 gap-tile lg:grid-cols-4">
          <StaggerItem className="relative col-span-2 min-h-52 overflow-hidden rounded-[var(--radius-organic)] sm:min-h-64 lg:row-span-2 lg:min-h-0">
            <Image src="/images/retreat-reviews.jpg" alt="Guests relaxing in a villa between classes" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-tile">
              <div className="glass rounded-[18px] p-4">
                <Sun aria-hidden className="size-6 text-amber" />
                <p className="mt-2 font-bold">Sunrise Sequence</p>
                <p className="text-sm text-white/80">Energising Vinyasa</p>
              </div>
              <div className="glass rounded-[18px] p-4">
                <Moon aria-hidden className="size-6 text-amber" />
                <p className="mt-2 font-bold">Sunset Sequence</p>
                <p className="text-sm text-white/80">Gentle & restorative</p>
              </div>
            </div>
          </StaggerItem>
          {/* Phones: workshops swipe two at a time; from md up the wrapper dissolves into the grid */}
          <div className="rail rail-half col-span-2 md:contents">
            {retreats.workshops.map((w, i) => {
              const Icon = icons[i];
              return (
                <StaggerItem
                  key={w.title}
                  className="flex min-h-24 flex-col justify-between gap-3 rounded-[var(--radius-organic)] border border-white/12 bg-white/[0.04] p-4 sm:p-5 lg:min-h-[clamp(108px,16svh,144px)]"
                >
                  <Icon aria-hidden className="size-7 text-amber" strokeWidth={1.6} />
                  <p className="font-bold leading-snug sm:text-lg">
                    {w.title}
                    <span className="mt-0.5 block text-sm font-normal text-white/70">{w.text}</span>
                  </p>
                </StaggerItem>
              );
            })}
          </div>
        </Stagger>
      </div>
    </section>
  );
}

export function Nearby() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <Reveal className="relative min-h-[260px] overflow-hidden rounded-[var(--radius-organic)] sm:min-h-[360px]">
          <Image src="/images/yogaretreats.jpg" alt="The Wos River flowing below the resort" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-center">
          <h2 className="h2">Ubud on Your Doorstep</h2>
          <p className="lead mt-3 text-ink-soft">
            Peaceful riverside jungle — with a free shuttle to Ubud on Mondays, Wednesdays & Fridays.
          </p>
          <dl className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-[22px] border border-line bg-line">
            {retreats.nearby.map((n) => (
              <div key={n.label} className="bg-paper p-4 sm:p-5">
                <dt className="sr-only">{n.label}</dt>
                <dd className="text-[2.4rem] font-bold leading-none">
                  <Counter to={+n.value} />
                  <span className="ml-1 text-base">{n.unit}</span>
                </dd>
                <dd className="mt-2 text-sm text-ink-soft">{n.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Villas() {
  return (
    <section className="bg-sand section-y">
      <div className="container-x">
        <SectionHeader title="Private & Shared Villas" text="Affordable luxury above the Wos River, with a 24-hour front desk." />
        <Stagger className="rail md:grid md:grid-cols-3 md:gap-tile">
          {retreats.villas.map((v) => (
            <StaggerItem key={v.title} className="group relative flex h-[min(480px,calc(100svh-var(--header-h)-220px))] min-h-[360px] items-end overflow-hidden rounded-[var(--radius-organic)] p-3 text-white md:h-[clamp(320px,calc(100svh-var(--header-h)-230px),520px)] md:min-h-0">
              <Image
                src={v.image}
                alt=""
                fill
                sizes="(min-width:768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jungle/70 to-transparent" />
              <div className="glass relative min-h-32 w-full rounded-[20px] p-5">
                <h3 className="h3">{v.title}</h3>
                <p className="mt-1 font-light text-white/85">{v.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
