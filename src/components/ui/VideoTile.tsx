"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";

/** Poster image that plays a muted room tour on hover or focus. Video is never preloaded. */
export function VideoTile({
  src,
  poster,
  title,
  note,
  className = "",
}: {
  src: string;
  poster: string;
  title: string;
  note?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    ref.current?.pause();
    setPlaying(false);
  };

  return (
    <button
      type="button"
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      onClick={() => (playing ? stop() : play())}
      aria-label={`${title} room tour — ${playing ? "pause" : "play"}`}
      className={`group relative block overflow-hidden rounded-[var(--radius-organic)] bg-jungle text-left ${className}`}
    >
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className={`object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-lotus)] group-hover:scale-105 ${playing ? "opacity-0" : "opacity-100"}`}
      />
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 size-full object-cover"
        aria-hidden
      />
      <span className="absolute inset-0 bg-gradient-to-t from-jungle/85 via-transparent to-transparent" />
      <span
        className={`glass absolute right-4 top-4 grid size-11 place-items-center rounded-full transition-opacity duration-300 ${playing ? "opacity-0" : "opacity-100"}`}
      >
        <Play aria-hidden className="ml-0.5 size-4 fill-white text-white" />
      </span>
      <span className="absolute inset-x-5 bottom-5 text-white">
        <span className="block text-lg font-bold leading-tight">{title}</span>
        {note && <span className="mt-1 block text-sm font-light text-white/80">{note}</span>}
      </span>
    </button>
  );
}
