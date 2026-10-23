import Image from "next/image";
import type { ReactNode } from "react";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  title,
  text,
  actions,
  image = "/images/yoga-retreat-in-bali.jpg",
}: {
  title: ReactNode;
  text: string;
  actions: ReactNode;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden text-white">
      <Parallax className="absolute inset-0" amount={16}>
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-jungle/55" />
      <div className="container-x relative py-[clamp(64px,10vw,128px)]">
        <Reveal className="glass mx-auto max-w-3xl rounded-[var(--radius-organic)] px-6 py-10 text-center sm:px-12 sm:py-12">
          <Image src="/brand/lotus.png" alt="" width={64} height={64} className="mx-auto size-14" />
          <h2 className="h2 mt-4">{title}</h2>
          <p className="lead mx-auto mt-4 max-w-[44ch] text-white/85">{text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">{actions}</div>
        </Reveal>
      </div>
    </section>
  );
}
