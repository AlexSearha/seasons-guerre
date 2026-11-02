import { ArrowUpRight } from "lucide-react";
import { CHANNEL_URL, getVideos } from "@/lib/youtube";
import VideoGallery from "./VideoGallery";

export default async function Videos() {
  const videos = await getVideos();
  return (
    <section
      id="videos"
      aria-label="Vidéos"
      className="relative px-[clamp(1.1rem,5vw,3rem)] py-[14vh]"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-fat text-[clamp(3.4rem,12vw,10rem)] leading-[.88] text-hi">
          Vidéos
        </h2>
        {videos.length > 0 ? (
          <VideoGallery videos={videos} />
        ) : (
          <div className="mt-[8vh]">
            <p className="text-2xl text-sepia italic">
              Les dernières vidéos sont sur la chaîne.
            </p>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-sepia px-6 font-ui font-semibold text-ink transition hover:bg-hi"
            >
              Voir la chaîne <ArrowUpRight size={18} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
