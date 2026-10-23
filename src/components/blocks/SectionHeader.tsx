import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/** Title left, one supporting line (and optional action) right — fills the row, no eyebrow. */
export function SectionHeader({
  title,
  text,
  action,
  tone = "light",
  className = "",
}: {
  title: ReactNode;
  text?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Reveal
      className={`mb-7 grid items-end gap-3 md:mb-9 md:grid-cols-[1.25fr_1fr] md:gap-12 ${className}`}
    >
      <h2 className="h2">{title}</h2>
      {(text || action) && (
        <div className="flex flex-col items-start gap-4 md:pb-1.5">
          {text && <p className={`lead max-w-[46ch] ${tone === "dark" ? "text-white/75" : "text-ink-soft"}`}>{text}</p>}
          {action}
        </div>
      )}
    </Reveal>
  );
}
