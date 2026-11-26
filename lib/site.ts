/** Réglages du site. Les valeurs NEXT_PUBLIC_* se règlent dans .env.local (voir .env.example). */
export const site = {
  title: "1871 : les cendres et le sang",
  author: "Seasons",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seasonsnovel.com",
  pitch:
    "Une œuvre musicale tirée du carnet de route d’Aristide, soldat de l’armée de Versailles jeté dans la guerre civile qui embrase Paris au printemps 1871.",
  youtubeChannel: "https://www.youtube.com/channel/UC8-sZBPr8exC6U3dtbyOezw",
  /** Playlist lue dans le lecteur (par défaut : toutes les vidéos de la chaîne). */
  youtubePlaylist: process.env.NEXT_PUBLIC_YT_PLAYLIST || "UU8-sZBPr8exC6U3dtbyOezw",
  /** Identifiant d’une vidéo précise ; prioritaire sur la playlist s’il est renseigné. */
  youtubeVideo: process.env.NEXT_PUBLIC_YT_VIDEO || "",
  instagram: "https://www.instagram.com/seasonsnovel",
  linktree: "https://linktr.ee/seasonsnovel",
} as const;
