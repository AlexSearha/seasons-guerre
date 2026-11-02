"use client";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { EmblaCarouselType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { useCallback, useEffect, useRef, useState } from "react";
import { CHANNEL_URL, type Video } from "@/lib/youtube";

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const sepia =
  "[filter:sepia(.9)_contrast(1.05)_brightness(.9)] group-hover:[filter:none] transition";

export default function VideoGallery({ videos }: { videos: Video[] }) {
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const v = videos[cur];

  // Carrousel : drag + inertie (dragFree), molette/trackpad horizontaux, boutons et barre de progression
  const [emblaRef, api] = useEmblaCarousel(
    { align: "start", dragFree: true, containScroll: "trimSnaps" },
    [WheelGesturesPlugin()],
  );
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const sync = useCallback((a: EmblaCarouselType) => {
    setProgress(Math.max(0, Math.min(1, a.scrollProgress())));
    setCanPrev(a.canScrollPrev());
    setCanNext(a.canScrollNext());
  }, []);
  useEffect(() => {
    if (!api) return;
    sync(api);
    api.on("scroll", sync).on("reInit", sync).on("select", sync);
    return () => {
      api.off("scroll", sync).off("reInit", sync).off("select", sync);
    };
  }, [api, sync]);

  const pick = (i: number) => {
    setCur(i);
    setPlaying(true);
    top.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <div
        ref={top}
        className="mt-[8vh] grid items-end gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
      >
        <div className="relative aspect-video bg-black outline outline-1 outline-offset-8 outline-sepia/60 shadow-[0_30px_60px_rgba(0,0,0,.6)]">
          {playing ? (
            <iframe
              key={v.id}
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
              title={v.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Lire : ${v.title}`}
              className="group absolute inset-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumb(v.id)}
                alt=""
                className={`size-full object-cover ${sepia}`}
              />
              <span className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-sepia text-ink shadow-[0_0_40px_rgba(224,112,47,.5)] transition group-hover:scale-110">
                <Play
                  size={30}
                  fill="currentColor"
                  className="translate-x-0.5"
                />
              </span>
            </button>
          )}
        </div>

        <div>
          <span className="inline-block -rotate-3 border-[3px] border-ember px-3 font-fat text-xl text-ember">
            {cur === 0 ? "Dernière vidéo" : "À l’écran"}
          </span>
          <h3 className="mt-5 font-fat text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.05] text-hi">
            {v.title}
          </h3>
          <p className="mt-2 text-xl text-lo italic">{v.when}</p>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-sepia py-3 pr-4 pl-6 font-ui font-semibold text-ink transition hover:bg-hi"
          >
            Voir la chaîne
            <span className="grid size-9 place-items-center rounded-full bg-ink text-sepia">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </div>
      </div>

      <div className="mt-[10vh]">
        <div
          ref={emblaRef}
          className="cursor-grab overflow-hidden pt-2 pb-8 select-none active:cursor-grabbing"
        >
          <ul className="-ml-6 flex touch-pan-y">
            {videos.map((x, i) =>
              i === cur ? null : (
                <li
                  key={x.id}
                  className="min-w-0 flex-[0_0_calc(min(78vw,300px)+1.5rem)] pl-6"
                >
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    className={`group block w-full bg-sepia p-3 pb-5 text-left text-ink shadow-[0_20px_40px_rgba(0,0,0,.5)] transition hover:-translate-y-1.5 hover:rotate-0 ${i % 2 ? "rotate-1" : "-rotate-1"}`}
                  >
                    <div className="relative aspect-video overflow-hidden bg-ink">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumb(x.id)}
                        alt=""
                        draggable={false}
                        loading="lazy"
                        className={`size-full object-cover ${sepia}`}
                      />
                      <span className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-sepia text-ink">
                        <Play
                          size={14}
                          fill="currentColor"
                          className="translate-x-px"
                        />
                      </span>
                    </div>
                    <span className="mt-3 block font-ui text-sm font-semibold opacity-70">
                      {x.when}
                    </span>
                    <span className="mt-1 line-clamp-2 block font-fat text-xl leading-tight">
                      {x.title}
                    </span>
                  </button>
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="flex items-center gap-6">
          <div aria-hidden className="relative h-px flex-1 bg-lo/40">
            <div
              className="absolute inset-y-0 left-0 bg-ember transition-[width] duration-150"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Vidéos précédentes"
              className="grid size-12 place-items-center rounded-full border border-sepia/40 text-sepia transition hover:bg-sepia hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-sepia"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              disabled={!canNext}
              aria-label="Vidéos suivantes"
              className="grid size-12 place-items-center rounded-full border border-sepia/40 text-sepia transition hover:bg-sepia hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-sepia"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
