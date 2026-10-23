import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { contact, links, nav, site, socials } from "@/content/site";
import { WhatsAppIcon, socialIcon } from "@/components/ui/BrandIcons";
import { Year } from "./Year";

const community = [
  { label: "Graduate Students", href: links.graduates },
  { label: "Continuing Education", href: links.vidya },
  { label: "Online Courses", href: links.courses },
  { label: "Charitable Activities", href: links.giving },
  { label: "BLISS! Blog", href: links.blog },
  { label: "Drops of Nectar Podcast", href: links.podcast },
];

// 44px tap rows on touch layouts; compact rows from lg, where a pointer is the norm (still above the 24px minimum)
const row = "inline-flex min-h-11 items-center lg:min-h-7";
const heading = "text-xs font-bold uppercase tracking-[0.16em] text-amber";

export function Footer() {
  return (
    <footer className="bg-jungle text-[0.95rem] text-ivory">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-6 py-8 md:gap-x-10 lg:grid-cols-[auto_auto_auto_minmax(0,1fr)] lg:gap-x-8 xl:gap-x-10">
        <div className="col-span-2 flex flex-wrap items-center justify-between gap-4 md:col-span-1 md:flex-col md:items-start md:justify-start">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Blooming Lotus Yoga — home">
            <Image src="/brand/lotus.png" alt="" width={40} height={40} className="size-10" />
            <span className="whitespace-nowrap font-bold uppercase tracking-[0.06em]">Blooming Lotus Yoga</span>
          </Link>
          <ul className="flex gap-2">
            {socials.map((s) => {
              const Icon = socialIcon[s.name];
              return (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${s.name} — ${s.count} ${s.unit}`}
                    className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-amber hover:bg-amber hover:text-ink lg:size-9"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <FooterList title="Explore" items={[{ label: "Home", href: "/" }, ...nav]} />
        <FooterList title="Community" items={community} />

        <div className="col-span-2 md:col-span-1">
          <h2 className={heading}>Visit Us</h2>
          <ul className="mt-2 text-white/80">
            <li className="flex items-start gap-2.5">
              <MapPin aria-hidden className="mt-[0.3rem] size-4 shrink-0 text-amber" />
              <a href={contact.mapLink} target="_blank" rel="noopener" className="max-w-[36ch] py-1 leading-snug hover:text-white">
                {contact.address.join(", ")}
              </a>
            </li>
            <li className="flex flex-wrap gap-x-5">
              <span className="flex items-center gap-2.5">
                <WhatsAppIcon className="size-4 shrink-0 text-amber" />
                <a href={contact.whatsappHref} target="_blank" rel="noopener" className={`${row} hover:text-white`}>
                  {contact.whatsapp}
                </a>
              </span>
              <span className="flex items-center gap-2.5">
                <Phone aria-hidden className="size-4 shrink-0 text-amber" />
                <a href={contact.phoneHref} className={`${row} hover:text-white`}>
                  {contact.phone}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle aria-hidden className="size-4 shrink-0 text-amber" />
              <a href={contact.messengerHref} target="_blank" rel="noopener" className={`${row} hover:text-white`}>
                Facebook Messenger
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 py-1 text-[0.8rem] text-white/55">
          <p className="py-2">
            © <Year /> {site.company} · Yoga Alliance ID {site.yaId}
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/contact" className={`${row} hover:text-white`}>
                Contact
              </Link>
            </li>
            <li>
              <a href={links.privacy} className={`${row} hover:text-white`}>
                Privacy
              </a>
            </li>
            <li>
              <a href={links.terms} className={`${row} hover:text-white`}>
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className={heading}>{title}</h2>
      {/* Two short columns from xl so the band stays three rows tall */}
      <ul className="mt-2 xl:grid xl:grid-flow-col xl:grid-rows-3 xl:gap-x-6">
        {items.map((i) => (
          <li key={i.label}>
            {i.href.startsWith("/") ? (
              <Link href={i.href} className={`${row} text-white/80 xl:whitespace-nowrap transition-colors hover:text-white`}>
                {i.label}
              </Link>
            ) : (
              <a
                href={i.href}
                target="_blank"
                rel="noopener"
                className={`${row} text-white/80 xl:whitespace-nowrap transition-colors hover:text-white`}
              >
                {i.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
