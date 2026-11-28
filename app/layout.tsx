import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Abril_Fatface, Archivo_Narrow, IM_Fell_English, IM_Fell_English_SC } from "next/font/google";
import { jsonLd, seo } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.title,
  description: seo.description,
  keywords: [...seo.keywords],
  applicationName: seo.titleShort,
  authors: [{ name: site.author, url: site.url }],
  creator: site.author,
  publisher: site.author,
  category: "music",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: "/",
    siteName: `${site.author} — ${seo.titleShort}`,
    locale: "fr_FR",
    type: "website",
    images: [seo.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#120c08",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${abril.variable} ${fell.variable} ${fellSc.variable} ${archivo.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          // Données structurées pour les moteurs de recherche
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
