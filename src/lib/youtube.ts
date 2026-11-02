import axios from "axios";

export const CHANNEL_URL = "https://www.youtube.com/seasonsnovel";
const HANDLE = "seasonsnovel";

export type Video = {
  id: string;
  title: string;
  published: string;
  when: string;
};

/** ID de la chaîne : variable d'env YOUTUBE_CHANNEL_ID (recommandé), sinon lu sur la page de la chaîne. */
async function channelId(): Promise<string | null> {
  if (process.env.YOUTUBE_CHANNEL_ID) return process.env.YOUTUBE_CHANNEL_ID;
  for (const path of [`@${HANDLE}`, HANDLE]) {
    try {
      const res = await axios.get(`https://www.youtube.com/${path}`, {
        headers: {
          "Accept-Language": "fr",
          Cookie: "CONSENT=PENDING+987; SOCS=CAI",
        },
      });
      const html = res.data;
      const m =
        html.match(/"(?:channelId|externalId)":"(UC[\w-]{22})"/) ??
        html.match(/channel\/(UC[\w-]{22})/);
      if (m) return m[1];
    } catch {
      /* on essaie l'URL suivante */
    }
  }
  return null;
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

function ago(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
  if (d < 1) return "aujourd’hui";
  if (d < 7) return rtf.format(-d, "day");
  if (d < 30) return rtf.format(-Math.floor(d / 7), "week");
  if (d < 365) return rtf.format(-Math.floor(d / 30), "month");
  return rtf.format(-Math.floor(d / 365), "year");
}

/** Dernières vidéos via le flux RSS public de la chaîne (aucune clé d'API). */
export async function getVideos(limit = 7): Promise<Video[]> {
  const id = await channelId();
  if (!id) return [];
  try {
    const res = await axios.get(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${id}`,
      {
        responseType: "text",
      },
    );

    const xml = res.data;
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .slice(0, limit)
      .flatMap((m) => {
        const vid = m[1].match(/<yt:videoId>([^<]+)</)?.[1];
        const title = m[1].match(/<title>([^<]*)</)?.[1];
        const pub = m[1].match(/<published>([^<]+)</)?.[1];
        return vid && title && pub
          ? [{ id: vid, title: decode(title), published: pub, when: ago(pub) }]
          : [];
      });
  } catch {
    return [];
  }
}
