"use client";

import { useState } from "react";

/* Click-to-play YouTube: shows the thumbnail first, so the page stays fast and sets no cookies until someone presses play. */
export function YouTube({ id, title, small = false }: { id: string; title: string; small?: boolean }) {
  const [play, setPlay] = useState(false);
  return (
    <div className={small ? "video video-sm" : "video"}>
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video-poster" onClick={() => setPlay(true)} aria-label={`Play: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/${small ? "hqdefault" : "maxresdefault"}.jpg`} alt="" loading="lazy" />
          <span className="video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
