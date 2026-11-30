import { site } from "@/lib/site";

/**
 * Référencement : tout ce qui aide à retrouver le projet.
 * Les moteurs s’appuient surtout sur le <title>, la description, les titres visibles de la page
 * et les données structurées (JSON-LD) ; la balise « keywords » n’est plus lue par Google,
 * mais elle reste utile pour d’autres moteurs et ne coûte rien.
 */
export const seo = {
  title: "1871 : les cendres et le sang — Seasons (Seasons Novel)",
  titleShort: "1871 : les cendres et le sang",
  description:
    "Seasons (Seasons Novel) présente 1871 : les cendres et le sang, une DocuFiction orchestrale et metal tirée du carnet de route d’un soldat pendant la guerre de 1870 et la Commune de Paris. Par les créateurs de The Inner Path. Bientôt sur YouTube et sur scène.",
  keywords: [
    "Seasons",
    "Seasons Novel",
    "SeasonsNovel",
    "seasonsnovel",
    "1871",
    "1870",
    "1871 les cendres et le sang",
    "Les cendres et le sang",
    "Guerre",
    "guerre de 1870",
    "guerre franco-prussienne",
    "Commune de Paris",
    "Semaine sanglante",
    "The Inner Path",
    "DocuFiction",
    "metal orchestral",
    "metal symphonique",
    "musique orchestrale",
    "concept album",
    "carnet de route",
  ],
  /** Autres noms du groupe, pour les moteurs et les données structurées. */
  alternateNames: ["Seasons Novel", "SeasonsNovel", "Seasons Project"],
  /** Profils officiels (relient le site au groupe dans les moteurs). */
  sameAs: [site.instagram, site.youtubeChannel, site.linktree],
  ogImage: {
    url: "/og.jpg",
    width: 1200,
    height: 630,
    alt: "1871 : les cendres et le sang — Seasons — Bientôt",
  },
} as const;

/** Données structurées schema.org (JSON-LD) : le groupe, l’œuvre et le site. */
export function jsonLd() {
  const group = {
    "@type": "MusicGroup",
    "@id": `${site.url}/#seasons`,
    name: site.author,
    alternateName: seo.alternateNames,
    url: site.url,
    sameAs: seo.sameAs,
    genre: ["Metal", "Musique orchestrale", "Metal symphonique"],
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      group,
      {
        "@type": "CreativeWork",
        "@id": `${site.url}/#1871`,
        name: seo.titleShort,
        alternateName: ["1871", "Guerre"],
        description: seo.description,
        genre: ["DocuFiction", "Metal", "Musique orchestrale"],
        inLanguage: "fr",
        creator: { "@id": `${site.url}/#seasons` },
        about: [
          { "@type": "Thing", name: "Guerre franco-prussienne de 1870" },
          { "@type": "Thing", name: "Commune de Paris (1871)" },
        ],
        temporalCoverage: "1870/1871",
        image: `${site.url}${seo.ogImage.url}`,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        url: site.url,
        name: `${seo.titleShort} — ${site.author}`,
        alternateName: seo.alternateNames,
        inLanguage: "fr",
        publisher: { "@id": `${site.url}/#seasons` },
      },
    ],
  };
}
