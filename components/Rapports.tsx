import { site } from "@/lib/site";
import NotifyForm from "./NotifyForm";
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
            « Si c’était pour aller combattre contre les Prussiens, j’aurais
            marché le cœur content… mais pour aller tirer sur des Français comme
            moi… <span className="r">C’est désolant.</span> »
            <cite>Bois de Meudon, 3 avril 1871</cite>
          </blockquote>
          <div className="figs">
            <div>
              <b>24</b>
              <span>minutes de musique originale</span>
            </div>
            <div>
              <b>21</b>
              <span>jouées en direct</span>
            </div>
          </div>
          <ul className="legend">
            <li>
              <i />
              Parcours d’Aristide, d’avril au 28 mai
            </li>
            <li>
              <i className="f" />
              Incendies
            </li>
            <li>
              <i className="e" />
              Enceinte fortifiée
            </li>
            <li>
              <i className="dash" />
              Reconnaissances et déplacements
            </li>
            <li>
              <i className="x">✕</i>Ce qu’il a vu à la Roquette :{" "}
              <span className="rd">à paraître</span>
            </li>
          </ul>
        </Reveal>

        <Reveal className="card" delay={0.15}>
          <div className="no">Rapport n° 2 · Coulisses</div>
          <h4>Préparatifs en cours</h4>
          <YouTubeLite thumbId={thumbId} />
          <div className="cap">
            <span>Images de production</span>
            <a
              href={site.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
            >
              Toutes les vidéos →
            </a>
          </div>
        </Reveal>
      </div>

      <NotifyForm />
    </section>
  );
}
