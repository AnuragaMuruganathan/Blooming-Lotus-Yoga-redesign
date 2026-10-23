import Image from "next/image";
import { links } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const tiles = [
  {
    title: "Vidya Online Courses",
    text: "Courses, audio recordings and eBooks to deepen your practice from home.",
    cta: "Browse Courses",
    href: links.courses,
    image: "/images/yoga-certification-course.jpg",
  },
  {
    title: "Giving Back",
    text: "Part of every training and retreat supports charities in Bali and rural India.",
    cta: "See Our Projects",
    href: links.giving,
    image: "/images/ytt-courses-ubud.jpg",
  },
];

export function OnlineGiving() {
  return (
    <section>
      <Stagger className="container-x grid gap-tile md:grid-cols-2">
        {tiles.map((t) => (
          <StaggerItem
            key={t.title}
            className="group relative flex min-h-[360px] items-end overflow-hidden rounded-[var(--radius-organic)] p-3 text-white"
          >
            <Image
              src={t.image}
              alt=""
              fill
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-lotus)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jungle/80 to-transparent" />
            <div className="glass relative flex w-full flex-col gap-4 rounded-[22px] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
              <div>
                <h2 className="h3">{t.title}</h2>
                <p className="mt-2 max-w-[38ch] font-light text-white/85">{t.text}</p>
              </div>
              <Button href={t.href} className="shrink-0">
                {t.cta}
              </Button>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
