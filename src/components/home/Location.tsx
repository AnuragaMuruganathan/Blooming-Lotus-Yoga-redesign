import Image from "next/image";
import { Waves, Flower2, Sparkles, Leaf, Droplets, MapPin } from "lucide-react";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";

const amenities = [
  { icon: Waves, label: "Private plunge pools" },
  { icon: Droplets, label: "Shared swimming pool" },
  { icon: Flower2, label: "Riverside yoga shala" },
  { icon: Sparkles, label: "Healing spa" },
  { icon: Leaf, label: "Amrita vegan restaurant" },
  { icon: MapPin, label: "15 min to central Ubud" },
];

export function Location() {
  return (
    <section className="relative overflow-hidden text-white">
      <Parallax className="absolute inset-0" amount={18}>
        <Image src="/images/family-villa.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-r from-jungle/80 via-jungle/40 to-jungle/10" />

      <div className="container-x relative grid gap-tile py-[clamp(48px,min(9vw,10svh),120px)] lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal className="glass rounded-[var(--radius-organic)] p-6 sm:p-10">
          <h2 className="h2">Our Spectacular Location</h2>
          <p className="lead mt-4 max-w-[40ch] text-white/85">
            Affordable-luxury villas above the Wos River and a sacred Balinese water temple.
          </p>
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 sm:gap-y-4">
            {amenities.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber text-ink">
                  <Icon aria-hidden className="size-[18px]" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid grid-cols-2 gap-tile">
          {[
            { src: "/images/bali-bliss-retreats.jpg", alt: "Aerial view of the resort pool in the jungle" },
            { src: "/images/accommodations.jpg", alt: "Villa room opening onto the pool and jungle" },
          ].map((img, i) => (
            <Reveal key={img.src} delay={0.1 + i * 0.08} className="glass rounded-[22px] p-1.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] sm:aspect-[4/5]">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
