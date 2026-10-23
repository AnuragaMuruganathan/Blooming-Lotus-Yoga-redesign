import Image from "next/image";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { ytt } from "@/content/programs";
import { contact, links } from "@/content/site";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { VideoTile } from "@/components/ui/VideoTile";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { Parallax } from "@/components/ui/Parallax";

export function Dates() {
  return (
    <section id="dates" className="section-y">
      <div className="container-x">
        <SectionHeader
          title="Upcoming Dates"
          text="Arrive by 4pm on day one, graduate at 2pm on the last. Maximum 18 students."
        />
        <Stagger className="rail md:grid md:grid-cols-2 md:gap-tile lg:grid-cols-4">
          {ytt.dates.map((d) => (
            <StaggerItem key={d.range} className="h-full">
              <a
                href={links.register}
                target="_blank"
                rel="noopener"
                className="card group flex h-full flex-col p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-amber"
              >
                <span className="text-[clamp(3.25rem,min(5vw,8svh),4.5rem)] font-bold leading-none text-amber">{d.month}</span>
                <span className="mt-4 text-xl font-bold">{d.range}</span>
                <span className="text-ink-soft">
                  {d.year} · {d.days}
                </span>
                <span className="mt-4 border-t border-line pt-4 text-sm text-ink-soft">With {d.teachers}</span>
                <span className="mt-5 flex items-center justify-between font-bold">
                  Register
                  <span className="grid size-10 place-items-center rounded-full bg-amber text-ink transition-transform group-hover:rotate-45">
                    <ArrowUpRight aria-hidden className="size-5" />
                  </span>
                </span>
              </a>
            </StaggerItem>
          ))}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-between gap-6 rounded-[var(--radius-organic)] bg-jungle p-6 text-ivory">
              <div>
                <p className="text-[3rem] font-bold leading-none">$500</p>
                <p className="mt-3 font-light text-white/80">deposit secures your place. Balance due on arrival.</p>
              </div>
              <p className="text-sm text-white/70">Payment plans & scholarships available on request.</p>
              <Button href={links.bookRoom}>Book a Room</Button>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section className="bg-sand section-y">
      <div className="container-x">
        <SectionHeader
          className="md:!mb-6"
          title="All-Inclusive Pricing"
          text={
            <>
              One price covers tuition, your room, meals and more. No hidden fees.{" "}
              <a href={links.costReview} target="_blank" rel="noopener" className="whitespace-nowrap font-bold text-amber-ink underline-offset-4 hover:underline">
                Compare 29 Bali schools →
              </a>
            </>
          }
        />
        <Stagger className="rail md:grid md:grid-cols-2 md:gap-tile lg:grid-cols-4">
          {ytt.rooms.map((r, i) => (
            <StaggerItem key={r.name} className="h-full">
              <div
                className={`flex h-full flex-col rounded-[var(--radius-organic)] p-5 lg:p-4 ${
                  i === 3 ? "bg-jungle text-ivory" : "card"
                }`}
              >
                <p className="font-bold">{r.name}</p>
                <p className="mt-2 flex items-start gap-1 leading-none">
                  <span className="mt-1.5 text-base font-bold">US$</span>
                  <span className="text-[clamp(2.25rem,min(3.4vw,5.4svh),3.2rem)] font-bold">{r.price}</span>
                </p>
                <p className={`mt-2 text-[0.95rem] ${i === 3 ? "text-white/75" : "text-ink-soft"}`}>{r.detail}</p>
                {r.badge && (
                  <p className="mt-auto pt-3">
                    <span className="inline-block rounded-full bg-amber px-3 py-1 text-[0.8125rem] font-bold text-ink">{r.badge}</span>
                  </p>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="rail mt-tile md:grid md:gap-tile lg:grid-cols-[2fr_1fr]">
          <div className="card p-5 sm:p-6">
            <p className="h3">Included</p>
            <ul className="mt-2.5 grid gap-x-4 gap-y-2 sm:grid-cols-2 xl:grid-cols-3">
              {ytt.included.map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-sm leading-snug sm:text-[0.95rem]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-amber text-ink">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="card flex flex-col p-5 sm:p-6">
            <p className="h3">Not Included</p>
            <ul className="mb-3 mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-ink-soft">
              {ytt.excluded.map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <Minus aria-hidden className="size-4 shrink-0" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-line pt-3 text-sm text-ink-soft">
              <strong className="text-ink">Live offsite?</strong> Homestays from US$20/day, meal plan US$360.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Schedule() {
  return (
    <section className="bg-jungle text-ivory">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
        <Parallax className="relative min-h-[150px] sm:min-h-[320px] lg:min-h-full" amount={12}>
          <Image
            src="/images/retreat-teachers.jpg"
            alt="Two teachers in a balancing pose beside the pool"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </Parallax>
        <div className="section-y px-[clamp(16px,4vw,64px)]">
          <Reveal>
            <h2 className="h2">A Day in Training</h2>
            <p className="lead mt-3 text-white/70">Two daily practices of meditation and asana, held by study and community.</p>
          </Reveal>
          <Stagger className="mt-7 grid border-t border-white/10 sm:grid-flow-col sm:grid-rows-[repeat(5,auto)] sm:gap-x-10">
            {ytt.schedule.map((s) => (
              <StaggerItem key={s.time + s.label} className="flex items-baseline gap-5 border-b border-white/10 py-2.5 sm:py-3">
                <span className="w-14 shrink-0 text-lg font-bold tabular-nums text-amber">{s.time}</span>
                <span className="text-[1.05rem]">{s.label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export function Curriculum() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeader title="Body, Mind & Soul" text="A complete, traditional curriculum — Hatha, Vinyasa and Yin, taught with heart." />
        <Stagger className="rail md:grid md:grid-cols-3 md:gap-tile">
          {ytt.curriculum.map((c) => (
            <StaggerItem key={c.title} className="card group h-full overflow-hidden">
              <div className="relative h-[clamp(130px,20svh,210px)] overflow-hidden">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <p className="glass absolute bottom-3 left-3 rounded-full px-4 py-1.5 font-bold text-white">{c.title}</p>
              </div>
              <ul className="space-y-2 p-5">
                {c.items.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber" />
                    {x}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function Teachers() {
  return (
    <section id="teachers" className="bg-sand section-y">
      <div className="container-x grid gap-6 lg:grid-cols-2 lg:gap-12">
        <Reveal className="relative min-h-[360px] overflow-hidden rounded-[var(--radius-organic)] sm:min-h-[380px]">
          <Image src="/images/three-teachers.jpg" alt="Three teachers practising asana together in the shala" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          <div className="glass absolute inset-x-3 top-3 rounded-[22px] p-5 text-white sm:bottom-3 sm:top-auto">
            <p className="h3">Sri Vidya Lineage</p>
            <p className="mt-1 font-light text-white/85">Authentic teachings from one of the world&apos;s oldest living Goddess traditions.</p>
          </div>
        </Reveal>
        <div className="flex min-w-0 flex-col">
          <Reveal>
            <h2 className="h2">Your Teachers</h2>
            <p className="lead mt-3 text-ink-soft">Senior teachers with decades of practice — all legally working in Bali.</p>
          </Reveal>
          <Stagger className="rail mt-6 md:flex md:flex-1 md:flex-col md:gap-tile">
            {ytt.teachers.map((t) => (
              <StaggerItem key={t.name} className="card flex flex-col justify-center p-4 sm:p-5 md:flex-1">
                <p className="text-xl font-bold">{t.name}</p>
                <p className="text-sm font-bold text-amber-ink">{t.role}</p>
                <p className="mt-1.5 text-ink-soft">{t.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export function Rooms() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeader
          title="Your Jungle Home"
          text="Hover or tap to tour the rooms. Pool, spa and the Amrita vegan restaurant are steps away."
        />
        <Stagger className="grid grid-cols-2 gap-tile lg:grid-cols-4">
          {ytt.rooms3d.map((r) => (
            <StaggerItem key={r.title}>
              <VideoTile src={r.video} poster={r.poster} title={r.title} className="aspect-[3/4] w-full" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function Films() {
  return (
    <section className="bg-jungle text-ivory section-y">
      <div className="container-x">
        <SectionHeader tone="dark" title="Hear From Our Graduates" text="Real stories from students who trained with us in Ubud." />
        <Stagger className="rail md:grid md:grid-cols-2 md:gap-tile lg:grid-cols-4">
          {ytt.films.map((f) => (
            <StaggerItem key={f.id}>
              <LiteYouTube id={f.id} title={f.title} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export const yttHeroActions = (
  <>
    <Button href="#dates">Choose Your Dates</Button>
    <Button href={contact.teacherWhatsappHref} variant="glass">
      Speak to a Teacher
    </Button>
  </>
);
