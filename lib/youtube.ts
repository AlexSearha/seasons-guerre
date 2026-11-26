import { site } from "@/lib/site";

const CHANNEL_ID = "UC8-sZBPr8exC6U3dtbyOezw";

/** Identifiant de la vidéo dont on affiche la miniature (vidéo choisie, sinon la plus récente). */
export async function getThumbnailVideoId(): Promise<string | null> {
  if (site.youtubeVideo) return site.youtubeVideo;
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
      {
        next: { revalidate: 3600 }, // relu au plus une fois par heure
      },
    );
    if (!res.ok) return null;
    const xml = await res.text();
    return xml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? null;
  } catch {
    return null;
  }
}
