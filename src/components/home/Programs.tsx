import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const programs = [
  {
    title: "Yoga Teacher Training",
    price: "From US$2,490",
    text: "Teach with confidence and skill — 225 hours, Yoga Alliance certified.",
    meta: ["21–23 days", "Max 18"],
    href: "/yoga-teacher-training",
    image: "/images/graduate.jpg",
    alt: "A smiling graduate of the teacher training in the jungle",
  },
  {
    title: "Yoga Retreats",
    price: "From US$350",
    text: "Unwind in tropical paradise with asana, breathwork and meditation.",
    meta: ["4 & 7 days", "Beginners welcome"],
    href: "/yoga-retreats",
    image: "/images/bali-yoga-retreat-5.jpg",
    alt: "A smiling guest sitting on jungle temple steps",
  },
  {
    title: "Meditation Retreats",
    price: "Teachings offered freely",
    text: "Quiet the mind, heal emotions and unlock your highest potential.",
    meta: ["7 days", "Beginner & Silent"],
    href: "/meditation-retreats",
    image: "/images/meditation-retreat-bali.jpg",
    alt: "Two students in prayer pose in the garden",
  },
];

export function Programs() {
  return (
    <section id="programs" className="bg-sand section-y">
      <div className="container-x">
        <SectionHeader
          title="Choose Your Path"
          text="Train to teach, unwind on retreat, or go deeper into stillness."
        />
        <Stagger className="rail md:grid md:grid-cols-3 md:gap-tile">
          {programs.map((p) => (
            <StaggerItem key={p.title}>
              <Link
                href={p.href}
                className="group relative flex h-[min(520px,calc(100svh-var(--header-h)-220px))] min-h-[400px] flex-col justify-end overflow-hidden rounded-[var(--radius-organic)] text-white md:h-[clamp(380px,calc(100svh-var(--header-h)-230px),560px)] md:min-h-0"
              >
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-lotus)] group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jungle/90 via-jungle/10 to-transparent" />
                <ul className="absolute left-4 top-4 flex flex-wrap gap-tile text-sm">
                  {p.meta.map((m) => (
                    <li key={m} className="glass rounded-full px-3 py-1">
                      {m}
                    </li>
                  ))}
                </ul>
                <div className="glass relative m-3 rounded-[22px] p-4 sm:p-5">
                  <p className="text-sm font-bold text-amber">{p.price}</p>
                  <div className="mt-1 flex items-center justify-between gap-3">
                    <h3 className="h3">{p.title}</h3>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber text-ink transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight aria-hidden className="size-5" />
                    </span>
                  </div>
                  <p className="mt-2 text-[0.95rem] font-light leading-snug text-white/85">{p.text}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
