import Image from "next/image";
import { Check, Wind, Music, Eye } from "lucide-react";
import { meditation } from "@/content/programs";
import { links } from "@/content/site";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";

export function Formats() {
  return (
    <section id="formats" className="section-y">
      <div className="container-x">
        <SectionHeader
          title="Two Ways to Go Within"
          text="Teachings are offered freely — you only pay for food and accommodation."
        />
        <Stagger className="rail md:grid md:gap-tile lg:grid-cols-2">
          {meditation.formats.map((f, i) => (
            <StaggerItem
              key={f.title}
              className={`grid h-full overflow-hidden rounded-[var(--radius-organic)] sm:grid-cols-2 ${
                i === 1 ? "bg-jungle text-ivory" : "card"
              }`}
            >
              <div className="relative min-h-32 sm:min-h-60">
                <Image src={f.image} alt="" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col p-5 sm:p-6">
                <p className={`text-sm font-bold ${i === 1 ? "text-amber" : "text-amber-ink"}`}>{f.level}</p>
                <h3 className="h3 mt-1">{f.title}</h3>
                <p className={`mt-2 ${i === 1 ? "text-white/75" : "text-ink-soft"}`}>{f.text}</p>
                <ul className="mt-4 space-y-1.5 text-[0.95rem]">
                  {f.items.map((x) => (
                    <li key={x} className="flex items-center gap-2.5">
                      <Check aria-hidden className={`size-4 shrink-0 ${i === 1 ? "text-amber" : "text-amber-ink"}`} strokeWidth={3} />
                      {x}
                    </li>
                  ))}
                </ul>
                <Button href={links[f.href]} variant={i === 1 ? "primary" : "outline"} className="mt-5 self-start">
                  Learn More
                </Button>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

const icons = [Wind, Music, Eye];

export function Practices() {
  return (
    <section className="relative overflow-hidden text-white">
      <Parallax className="absolute inset-0" amount={16}>
        <Image src="/images/yoga-retreat-in-bali.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-jungle/60" />
      <div className="container-x relative section-y">
        <SectionHeader
          tone="dark"
          title="Three Root Practices"
          text="Silent meditation in the yogic tradition, supported by Yoga Nidra and daily dharma talks."
        />
        <Stagger className="rail md:grid md:grid-cols-3 md:gap-tile">
          {meditation.practices.map((p, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={p.title} className="glass flex min-h-56 flex-col justify-between rounded-[var(--radius-organic)] p-6">
                <span className="grid size-14 place-items-center rounded-full bg-amber text-ink">
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="h3">{p.title}</h3>
                  <p className="mt-2 font-light text-white/85">{p.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export function Commitment() {
  return (
    <section className="section-y section-light">
      <div className="container-x grid gap-tile md:grid-cols-3">
        <Reveal className="relative min-h-60 overflow-hidden rounded-[var(--radius-organic)] sm:min-h-72 md:col-span-2">
          <Image
            src="/images/yoga-teacher-training-bali-5.jpg"
            alt="Two students meditating cross-legged on a garden path"
            fill
            sizes="(min-width:768px) 66vw, 100vw"
            className="object-cover"
          />
          <p className="glass absolute inset-x-3 bottom-3 rounded-[20px] p-5 text-[clamp(1.2rem,2vw,1.6rem)] font-light text-white">
            “Master your body & mind. Expand your awareness. Develop greater insight.”
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-between gap-6 rounded-[var(--radius-organic)] bg-amber p-6 text-ink sm:p-8">
          <p className="text-[clamp(2rem,3.4vw,2.8rem)] font-bold leading-[1.05]">Never cancelled at the last minute.</p>
          <p>All teachers hold legal documents to teach in Bali.</p>
          <Button href={links.meditationApply} variant="dark">
            Apply Now
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
