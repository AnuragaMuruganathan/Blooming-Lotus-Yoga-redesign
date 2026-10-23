import Image from "next/image";
import Link from "next/link";

/** Gold lotus + a spaced Cormorant serif wordmark. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Blooming Lotus Yoga — home"
      className={`flex min-h-11 items-center gap-2.5 ${tone === "light" ? "text-white" : "text-ink"} ${className}`}
    >
      <Image src="/brand/lotus.png" alt="" width={44} height={44} className="size-10 sm:size-11" preload />
      <span className="whitespace-nowrap font-serif text-[0.95rem] font-medium uppercase tracking-[0.08em] sm:text-[1.2rem] sm:tracking-[0.14em] xl:text-[1.35rem] xl:tracking-[0.16em]">
        Blooming Lotus Yoga
      </span>
    </Link>
  );
}
