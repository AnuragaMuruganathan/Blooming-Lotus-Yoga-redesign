"use client";

import { Play } from "lucide-react";
import { useState } from "react";

/** Click-to-load YouTube embed: no third-party JS until the visitor asks for it. */
export function LiteYouTube({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  const [active, setActive] = useState(false);
  // The 1280px 16:9 poster where YouTube has one; it answers with a 120px placeholder when it doesn't
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);

  return (
    <div className={`relative aspect-video overflow-hidden rounded-[var(--radius-organic)] bg-jungle ${className}`}>
      {active ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 size-full"
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail, external */}
          <img
            src={poster}
            alt=""
            loading="lazy"
            onLoad={(e) => e.currentTarget.naturalWidth <= 120 && setPoster(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
            className="absolute inset-0 size-full scale-[1.05] object-cover transition-transform duration-700 ease-[var(--ease-lotus)] group-hover:scale-[1.07]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-jungle/80 via-jungle/10 to-transparent" />
          <span className="glass absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-transform duration-500 group-hover:scale-110">
            <Play aria-hidden className="ml-1 size-7 fill-white text-white" />
          </span>
          <span className="absolute inset-x-5 bottom-4 text-left text-sm font-bold text-white sm:text-base">{title}</span>
        </button>
      )}
    </div>
  );
}
