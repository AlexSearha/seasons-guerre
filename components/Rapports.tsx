import { site } from "@/lib/site";
import NotifyForm from "./NotifyForm";
import { IconEnceinte, IconFeu, IconFin, IconParcours } from "./LegendIcons";
import Reveal from "./Reveal";
import YouTubeLite from "./YouTubeLite";
import { getThumbnailVideoId } from "@/lib/youtube";

export default async function Rapports() {
  const thumbId = await getThumbnailVideoId();
  return (
    <section className="leg" aria-labelledby="rapports-titre">
      <h3 id="rapports-titre">Rapports</h3>
      <div className="grid">
        <Reveal className="card">
          <div className="no">Rapport n° 1 · Le carnet</div>
          <h4>Extrait du carnet</h4>
          <blockquote className="quote">
            « Si c’était pour aller combattre contre les Prussiens, j’aurais marché le cœur content… mais pour aller tirer
            sur des Français comme moi… <span className="r">C’est désolant.</span> »
            <cite>Bois de Meudon, 3 avril 1871</cite>
          </blockquote>
          <p className="tagline-sm">{site.tagline}</p>
          <ul className="legend">
            <li><IconParcours />Parcours d’Aristide, d’avril à fin mai</li>
            <li><IconFeu />Incendies</li>
            <li><IconEnceinte />Enceinte fortifiée</li>
            <li><IconFin />Fin du récit</li>
          </ul>
        </Reveal>

        <Reveal className="card" delay={0.15}>
          <div className="no">Rapport n° 2 · Coulisses</div>
          <h4>Préparatifs en cours</h4>
          <YouTubeLite thumbId={thumbId} />
          <div className="cap">
            <span>Images de production</span>
            <a href={site.youtubeChannel} target="_blank" rel="noopener noreferrer">
              Toutes les vidéos →
            </a>
          </div>
        </Reveal>
      </div>

      <NotifyForm />
    </section>
  );
}
