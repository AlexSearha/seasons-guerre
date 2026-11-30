import Affiche from "@/components/Affiche";
import Intro from "@/components/Intro";
import Parcours from "@/components/Parcours";
import Rapports from "@/components/Rapports";
import Teaser from "@/components/Teaser";
import InnerPath from "@/components/InnerPath";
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
        <InnerPath />
      </main>
      <footer className="ft">
        <nav className="ft-links" aria-label="Seasons ailleurs">
          <a
            href={site.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={site.bandcamp} target="_blank" rel="noopener noreferrer">
            Bandcamp
          </a>
          <a href={site.linktree} target="_blank" rel="noopener noreferrer">
            Tous les liens
          </a>
        </nav>
        <p>
          Seasons · Seasons Novel · {site.title} · © {new Date().getFullYear()}
        </p>
      </footer>
    </>
  );
}
