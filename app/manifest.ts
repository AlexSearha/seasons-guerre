import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "1871 : les cendres et le sang — Seasons",
    short_name: "1871",
    description: "Une DocuFiction orchestrale et metal, à découvrir sur YouTube et sur scène.",
    start_url: "/",
    display: "standalone",
    background_color: "#120c08",
    theme_color: "#120c08",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
