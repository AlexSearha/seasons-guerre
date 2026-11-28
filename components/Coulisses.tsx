import { site } from "@/lib/site";
import { getThumbnailVideoId } from "@/lib/youtube";
import Reveal from "./Reveal";
import YouTubeLite from "./YouTubeLite";

/** Grande section vidéo : la vitrine du site « soon ». */
export default async function Coulisses() {
  const thumbId = await getThumbnailVideoId();

  return (
    <section className="coulisses" id="coulisses" aria-labelledby="coulisses-titre">
      <div className="coulisses-head">
        <div className="kick2">En ce moment, sur YouTube</div>
        <h3 id="coulisses-titre">Les coulisses de la fabrication</h3>
        <p>Suivez la naissance de l’œuvre, vidéo après vidéo.</p>
      </div>

      <Reveal className="screen">
        <YouTubeLite thumbId={thumbId} />
      </Reveal>

      <div className="coulisses-cta">
        <a className="btn btn-main" href={site.youtubeSubscribe} target="_blank" rel="noopener noreferrer">
          S’abonner à la chaîne
        </a>
        <a className="btn" href={site.youtubeChannel} target="_blank" rel="noopener noreferrer">
          Toutes les vidéos →
        </a>
      </div>
    </section>
  );
}
