/** Réglages du site. Les valeurs NEXT_PUBLIC_* se règlent dans .env.local (voir .env.example). */
/**
 * Phase du site :
 * - "soon"   : site d’attente (affiche, extrait, coulisses, inscription) — par défaut ;
 * - "sortie" : version complète avec le plan de Paris animé.
 * Se règle avec NEXT_PUBLIC_PHASE dans .env.local ou chez l’hébergeur.
 */
export type Phase = "soon" | "sortie";
export const phase: Phase =
  process.env.NEXT_PUBLIC_PHASE === "sortie" ? "sortie" : "soon";

export const site = {
  title: "1871 : les cendres et le sang",
  author: "Seasons",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seasonsnovel.com",
  pitch:
    "Une œuvre musicale tirée du carnet de route d’Aristide, soldat de l’armée de Versailles jeté dans la guerre civile qui embrase Paris au printemps 1871.",
  tagline:
    "Une DocuFiction orchestrale et metal, à découvrir sur YouTube et sur scène.",
  youtubeChannelId: "UC8-sZBPr8exC6U3dtbyOezw",
  youtubeChannel: "https://www.youtube.com/channel/UC8-sZBPr8exC6U3dtbyOezw",
  youtubeSubscribe:
    "https://www.youtube.com/channel/UC8-sZBPr8exC6U3dtbyOezw?sub_confirmation=1",
  /** Playlist lue dans le lecteur (par défaut : toutes les vidéos de la chaîne). */
  youtubePlaylist:
    process.env.NEXT_PUBLIC_YT_PLAYLIST || "UU8-sZBPr8exC6U3dtbyOezw",
  /** Identifiant d’une vidéo précise ; prioritaire sur la playlist s’il est renseigné. */
  youtubeVideo: process.env.NEXT_PUBLIC_YT_VIDEO || "",
  /** Site du premier projet de Seasons. */
  innerPathUrl: "https://the-inner-path.seasonsnovel.com",
  instagram: "https://www.instagram.com/seasonsnovel",
  linktree: "https://linktr.ee/seasonsnovel",
  bandcamp: "https://seasonsnovel.bandcamp.com/",
} as const;
