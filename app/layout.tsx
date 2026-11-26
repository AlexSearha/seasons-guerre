import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Abril_Fatface, Archivo_Narrow, IM_Fell_English, IM_Fell_English_SC } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const abril = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--font-abril", display: "swap" });
const fell = IM_Fell_English({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-fell",
  display: "swap",
});
const fellSc = IM_Fell_English_SC({ weight: "400", subsets: ["latin"], variable: "--font-fell-sc", display: "swap" });
const archivo = Archivo_Narrow({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-archivo", display: "swap" });

const description = "Avril – mai 1871. Le carnet de route d’un soldat, de Meudon à la Roquette. Bientôt.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.title} — Bientôt`,
  description,
  openGraph: {
    title: site.title,
    description,
    siteName: site.author,
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.title, description },
};

export const viewport: Viewport = {
  themeColor: "#120c08",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${abril.variable} ${fell.variable} ${fellSc.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
