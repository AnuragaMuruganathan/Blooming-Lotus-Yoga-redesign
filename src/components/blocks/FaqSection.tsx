import Image from "next/image";
import type { Faq } from "@/content/faqs";
import { contact } from "@/content/site";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function FaqSection({ items, image = "/images/ubud-meditation-retreat.jpg" }: { items: Faq[]; image?: string }) {
  return (
    <section className="section-y section-light">
      <div className="container-x grid gap-8 lg:grid-cols-[0.85fr_1.4fr] lg:gap-14">
        <Reveal className="flex flex-col gap-6">
          <h2 className="h2">Questions, Answered</h2>
          <div className="relative flex min-h-48 flex-1 flex-col justify-end overflow-hidden rounded-[var(--radius-organic)] bg-jungle p-6 text-ivory sm:p-8">
            <Image src={image} alt="" fill sizes="30vw" className="object-cover opacity-45" />
            <div className="relative">
              <p className="h3">Still wondering?</p>
              <p className="mt-2 font-light text-white/80">Speak to a teacher — we reply within 24 hours.</p>
              <Button href={contact.whatsappHref} className="mt-5">
                Message Us
              </Button>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
