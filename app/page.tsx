import Affiche from "@/components/Affiche";
import Intro from "@/components/Intro";
import Parcours from "@/components/Parcours";
import Rapports from "@/components/Rapports";
import Teaser from "@/components/Teaser";
import TopBar from "@/components/TopBar";
import { phase, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        {phase === "sortie" ? (
          // Sortie officielle : le plan de Paris animé
          <>
            <Intro />
            <Parcours />
            <Rapports />
          </>
        ) : (
          // Site d’attente
          <>
            <Affiche />
            <Teaser />
          </>
        )}
      </main>
      <footer className="ft">
        <p className="about">
          <strong>Seasons</strong> (Seasons Novel), créateurs de{" "}
          <em>The Inner Path</em>, présente{" "}
          <strong>1871 : les cendres et le sang</strong>, une DocuFiction
          orchestrale et metal sur la guerre de 1870 et la Commune de Paris, à
          découvrir sur YouTube et sur scène.
        </p>
        <nav className="ft-links" aria-label="Seasons ailleurs">
          <a
            href={site.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram @seasonsnovel
          </a>
          <a href={site.linktree} target="_blank" rel="noopener noreferrer">
            Tous les liens
          </a>
        </nav>
        <p>
          {site.author} · {site.title} · seasonsnovel.com
        </p>
      </footer>
    </>
  );
}
