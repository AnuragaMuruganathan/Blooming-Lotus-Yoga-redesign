import Image from "next/image";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { Button } from "@/components/ui/Button";

const stats = [
  { node: <Counter to={10} suffix="+" />, label: "Years teaching in Ubud" },
  { node: <Counter to={50} suffix="+" />, label: "Countries of students" },
  { node: <Counter to={3} />, label: "Senior lead teachers" },
  { node: <Counter to={4.9} decimals={1} />, label: "Average review rating" },
];

export function Welcome() {
  return (
    <section className="section-y">
      <div className="container-x grid items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal className="relative min-h-[220px] sm:min-h-[380px] lg:min-h-[clamp(380px,calc(100svh-var(--header-h)-140px),600px)]">
          <Parallax className="absolute inset-0 rounded-[var(--radius-organic)]" amount={10}>
            <Image
              src="/images/lighting-the-lamp.jpg"
              alt="Teachers lighting the ceremonial lamp at the opening of a training"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Parallax>
          <div className="glass-light absolute bottom-3 right-3 hidden w-[38%] max-w-[200px] overflow-hidden rounded-[22px] p-1.5 sm:bottom-4 sm:right-4 sm:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
              <Image
                src="/images/train-with-teacher.jpg"
                alt="A teacher demonstrating an arm balance"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-center">
          <h2 className="h2">A Decade of Heart‑Based Yoga in Ubud</h2>
          <p className="lead mt-4 text-ink-soft">
            Students from over 50 countries have found their practice — and each other — at our riverside jungle home.
          </p>
          <p className="mt-4 border-l-2 border-amber pl-4 text-ink">
            Founded by <strong>Lily Goncalves</strong> in the Sri Vidya lineage, one of the world&apos;s oldest living
            Goddess traditions.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-px sm:grid-cols-4 overflow-hidden rounded-[22px] border border-line bg-line">
            {stats.map((s) => (
              <div key={s.label} className="bg-paper p-3 sm:p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[clamp(1.8rem,2.6vw,2.4rem)] font-bold leading-none">{s.node}</dd>
                <dd className="mt-1.5 text-[0.8125rem] leading-tight text-ink-soft sm:mt-2 sm:text-sm sm:leading-normal">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/yoga-teacher-training#teachers">Meet Your Teachers</Button>
            <Button href="/contact" variant="outline">
              Say Hello
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
