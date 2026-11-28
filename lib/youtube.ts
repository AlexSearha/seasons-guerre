import { site } from "@/lib/site";

/** Identifiant de la vidéo dont on affiche la miniature : la vidéo choisie, sinon la plus récente de la chaîne. */
export async function getThumbnailVideoId(): Promise<string | null> {
  if (site.youtubeVideo) return site.youtubeVideo;
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtubeChannelId}`, {
      next: { revalidate: 3600 }, // relu au plus une fois par heure
    });
    if (!res.ok) return null;
    const xml = await res.text();
    return xml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? null;
  } catch {
    return null;
  }
}
