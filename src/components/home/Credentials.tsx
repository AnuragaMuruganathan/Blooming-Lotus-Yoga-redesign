import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { awards, featured, links, site, socials, yaBadges } from "@/content/site";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { socialIcon } from "@/components/ui/BrandIcons";

export function Credentials() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeader title="Certified, Awarded & Loved" text="Recognised by Yoga Alliance, travel awards and a global community." />
        <Stagger className="rail md:grid md:gap-tile lg:grid-cols-12">
          <StaggerItem className="lg:col-span-5">
            <a
              href={links.yogaAlliance}
              target="_blank"
              rel="noopener"
              className="card group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:border-amber sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                {yaBadges.map((b) => (
                  <Image key={b.src} src={b.src} alt={b.alt} width={120} height={120} className="size-16 sm:size-[clamp(64px,11svh,96px)]" />
                ))}
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="h3">Yoga Alliance Certified</p>
                  <p className="mt-1 text-ink-soft">RYS 200 · E-RYT 500 · YACEP · ID {site.yaId}</p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-amber text-ink transition-transform group-hover:rotate-45">
                  <ArrowUpRight aria-hidden className="size-5" />
                  <span className="sr-only">Verify credentials</span>
                </span>
              </div>
            </a>
          </StaggerItem>

          <StaggerItem className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-6 rounded-[var(--radius-organic)] bg-jungle p-6 text-ivory sm:p-8">
              <ul className="grid grid-cols-3 items-center gap-4">
                {awards.map((a) => (
                  <li key={a.src} className="grid place-items-center">
                    <Image src={a.src} alt={a.alt} width={140} height={140} className="size-20 object-contain sm:size-[clamp(80px,12svh,128px)]" />
                  </li>
                ))}
              </ul>
              <div>
                <p className="h3">Award-Winning Yoga School</p>
                <p className="mt-1 text-white/70">Yoga Retreat of the Year · TripAdvisor Excellence · THA Winner</p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="lg:col-span-7">
            <div className="card flex h-full flex-col justify-center gap-5 p-6 sm:p-8">
              <p className="h3">As Featured On</p>
              <ul className="grid grid-cols-2 gap-tile sm:grid-cols-4">
                {featured.map((f) => (
                  <li key={f.src} className="grid h-16 place-items-center rounded-2xl bg-white px-3 ring-1 ring-line">
                    <Image
                      src={f.src}
                      alt={f.alt}
                      width={270}
                      height={94}
                      className="h-10 w-auto object-contain"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          <StaggerItem className="lg:col-span-5">
            <ul className="grid h-full grid-cols-2 gap-tile">
              {socials.map((s) => {
                const Icon = socialIcon[s.name];
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener"
                      className="card group flex h-full items-center gap-3 p-4 transition-colors hover:border-amber"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sand transition-colors group-hover:bg-amber">
                        <Icon className="size-5" />
                      </span>
                      <span>
                        <span className="block text-xl font-bold leading-none">{s.count}</span>
                        <span className="text-sm text-ink-soft">
                          {s.name} {s.unit}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
