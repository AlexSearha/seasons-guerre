"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** Lecteur YouTube chargé seulement au clic (aucun cookie ni script tiers avant). */
export default function YouTubeLite({ thumbId }: { thumbId: string | null }) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(
    thumbId ? `https://i.ytimg.com/vi/${thumbId}/maxresdefault.jpg` : null,
  );

  const src = site.youtubeVideo
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(site.youtubeVideo)}?autoplay=1&rel=0`
    : `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(site.youtubePlaylist)}&autoplay=1&rel=0`;

  return (
    <div className="frame">
      {playing ? (
        <iframe
          src={src}
          title="Vidéos de production"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          {thumb && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="thumb"
              src={thumb}
              alt=""
              loading="lazy"
              // maxresdefault n'existe pas pour toutes les vidéos : repli sur hqdefault
              onError={() =>
                thumbId &&
                setThumb(`https://i.ytimg.com/vi/${thumbId}/hqdefault.jpg`)
              }
            />
          )}
          <button
            type="button"
            aria-label="Lire la vidéo"
            onClick={() => setPlaying(true)}
          >
            ▶
          </button>
        </>
      )}
    </div>
  );
}
