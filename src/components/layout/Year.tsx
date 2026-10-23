"use client";

import { useEffect, useRef } from "react";

// Reads the clock after mount so the prerendered shell stays static (Cache Components rule).
export function Year() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear());
  }, []);
  return <span ref={ref}>2026</span>;
}
