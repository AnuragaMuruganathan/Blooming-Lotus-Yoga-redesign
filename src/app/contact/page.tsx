import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, Building2 } from "lucide-react";
import { PageHero } from "@/components/blocks/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { WhatsAppIcon, socialIcon } from "@/components/ui/BrandIcons";
import { contact, socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Questions about yoga teacher training, retreats or meditation in Ubud, Bali? We reply within 24 hours.",
};

const methods = [
  { icon: WhatsAppIcon, label: "WhatsApp", value: contact.whatsapp, note: "New bookings & care", href: contact.whatsappHref, accent: true },
  { icon: Phone, label: "Phone", value: contact.phone, note: "Admin office", href: contact.phoneHref },
  { icon: MessageCircle, label: "Messenger", value: "Facebook", note: "Chat with us", href: contact.messengerHref },
];

export default function ContactPage() {
  return (
    <>
      <PageHero short image="/images/family-villa.jpg" title="We're Here to Help" pillars={["Award-winning support", "Reply within 24 hours"]} />

      <section className="texture-lotus section-y">
        <div className="container-x grid gap-tile lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="flex flex-col gap-3">
            <h2 className="h2">Send Us a Message</h2>
            <div className="flex-1">
              <ContactForm />
            </div>
          </Reveal>

          <Stagger className="grid content-end gap-tile">
            <div className="grid gap-tile sm:grid-cols-2">
              {methods.map(({ icon: Icon, ...m }) => (
                <StaggerItem key={m.label} className={m.accent ? "sm:col-span-2" : undefined}>
                  <a
                    href={m.href}
                    target={m.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener"
                    className={`group flex h-full gap-3 rounded-[var(--radius-organic)] p-4 transition-transform sm:gap-4 sm:p-5 duration-300 hover:-translate-y-1 ${
                      m.accent ? "items-center bg-amber text-ink" : "card items-center hover:border-amber"
                    }`}
                  >
                    <Icon aria-hidden className={m.accent ? "size-9 shrink-0" : "size-6"} />
                    <span>
                      <span className="block text-sm font-bold">{m.label}</span>
                      <span className={`block font-bold ${m.accent ? "text-2xl" : "text-lg"}`}>{m.value}</span>
                      <span className={`block text-sm ${m.accent ? "text-ink/75" : "text-ink-soft"}`}>{m.note}</span>
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </div>

            <StaggerItem className="rounded-[var(--radius-organic)] bg-jungle p-5 text-ivory sm:p-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 font-bold text-amber">
                    <MapPin aria-hidden className="size-4" /> Bali Retreat Centre
                  </p>
                  <address className="mt-2 text-[0.95rem] not-italic leading-snug text-white/80">
                    {contact.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
                <div>
                  <p className="flex items-center gap-2 font-bold text-amber">
                    <Building2 aria-hidden className="size-4" /> Hong Kong Office
                  </p>
                  <address className="mt-2 text-[0.95rem] not-italic leading-snug text-white/80">
                    {contact.hongKong.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <ul className="grid grid-cols-4 gap-tile">
                {socials.map((s) => {
                  const Icon = socialIcon[s.name];
                  return (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener"
                        aria-label={`${s.name} — ${s.count} ${s.unit}`}
                        className="card flex flex-col items-center gap-1 py-3 transition-colors hover:border-amber"
                      >
                        <Icon className="size-5" />
                        <span className="text-sm font-bold">{s.count}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="pb-[clamp(40px,min(6vw,8svh),84px)]">
        <Reveal className="container-x">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="block font-bold">15 min from central Ubud</span>
              <span className="block text-sm text-ink-soft">1 hr from Denpasar airport (DPS)</span>
            </p>
            <a
              href={contact.mapLink}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-ink/20 px-5 text-[0.95rem] font-bold transition-colors hover:border-ink hover:bg-ink hover:text-ivory sm:self-auto"
            >
              <MapPin aria-hidden className="size-4" /> Get Directions
            </a>
          </div>
          <div className="relative h-[clamp(300px,calc(100svh-var(--header-h)-200px),520px)] overflow-hidden rounded-[var(--radius-organic)] border border-line">
            <iframe
              title="Map to Blooming Lotus Yoga, Lodtunduh, Ubud"
              src={contact.mapEmbed}
              className="absolute inset-0 size-full grayscale-[35%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
