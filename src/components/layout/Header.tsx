"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contact, nav, socials } from "@/content/site";
import { Logo } from "./Logo";
import { WhatsAppIcon, socialIcon } from "@/components/ui/BrandIcons";

export function Header() {
  const pathname = usePathname();
  // The menu remembers the route it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((typeof next === "function" ? next(open) : next) ? pathname : null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const left = nav.slice(0, 3);

  return (
    <>
      {/* A bar in the hero card's sage glass, laid over the top of the hero; it scrolls away with the page.
          container-x puts its edges on the same lines as the page content. */}
      <header className="container-x absolute inset-x-0 top-0 z-[60] pt-3 sm:pt-4">
        <div className="glass flex h-16 items-center justify-between rounded-[22px] bg-[rgb(48_60_46/0.45)] pl-4 pr-2.5 text-white backdrop-blur-[24px] backdrop-saturate-150 sm:pl-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-5 xl:px-8">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-9">
              {left.map((l) => (
                <li key={l.href}>
                  <NavLink href={l.href} active={pathname === l.href}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Logo tone="light" />

          <div className="hidden items-center justify-end gap-5 lg:flex xl:gap-7">
            <NavLink href="/contact" active={pathname === "/contact"}>
              Contact
            </NavLink>
            <span aria-hidden className="hidden h-8 w-px bg-white/25 xl:block" />
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-amber px-5 xl:px-6 text-[0.95rem] font-bold text-ink shadow-[0_10px_30px_-14px_rgb(252_175_68/0.9)] transition-[background-color,transform] duration-300 hover:bg-amber-hover active:scale-[0.97]"
            >
              <WhatsAppIcon className="size-[18px]" />
              Message Us
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-white/35 bg-white/10 text-white lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] flex flex-col bg-jungle/95 px-6 pb-8 pt-28 text-ivory backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {[{ label: "Home", href: "/" }, ...nav].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === l.href ? "page" : undefined}
                      className={`block py-2 text-[2.1rem] font-bold leading-tight ${pathname === l.href ? "text-amber" : ""}`}
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-5">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener"
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber font-bold text-ink"
              >
                <WhatsAppIcon className="size-5" /> Message Us on WhatsApp
              </a>
              <ul className="flex justify-center gap-3">
                {socials.map((s) => {
                  const Icon = socialIcon[s.name];
                  return (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener"
                        aria-label={s.name}
                        className="grid size-11 place-items-center rounded-full border border-white/20"
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-[0.95rem] text-white/90 transition-colors hover:text-white after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-amber after:transition-transform after:duration-300 hover:after:scale-x-100 ${
        active ? "after:scale-x-100" : "after:scale-x-0"
      }`}
    >
      {children}
    </Link>
  );
}
