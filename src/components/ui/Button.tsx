import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "glass" | "outline" | "dark";

const styles: Record<Variant, string> = {
  primary:
    "bg-amber text-ink hover:bg-amber-hover shadow-[0_10px_30px_-12px_rgb(252_175_68/0.8)] hover:shadow-[0_14px_36px_-12px_rgb(252_175_68/0.95)]",
  glass: "glass text-white hover:bg-white/25",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  dark: "bg-jungle text-ivory hover:bg-jungle-soft",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", arrow = true, className = "" }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-bold tracking-wide transition-[background-color,color,box-shadow,border-color,transform] duration-300 ease-[var(--ease-lotus)] active:scale-[0.97] ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  return external ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
