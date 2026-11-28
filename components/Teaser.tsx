import Coulisses from "./Coulisses";
import NotifyForm from "./NotifyForm";
import Reveal from "./Reveal";

/** Suite du site « soon » : les coulisses en grand, un extrait du carnet, l’inscription. */
export default function Teaser() {
  return (
    <>
      <Coulisses />

      <section className="leg" id="carnet" aria-label="Le carnet">
        <Reveal className="card carnet-solo">
          <div className="no">Le carnet</div>
          <blockquote className="quote">
            « Si c’était pour aller combattre contre les Prussiens, j’aurais
            marché le cœur content… mais pour aller tirer sur des Français comme
            moi… <span className="r">C’est désolant.</span> »
            <cite>Aristide · bois de Meudon, 3 avril 1871</cite>
          </blockquote>
          <p className="sm">
            De la neige de décembre 1870 aux incendies de mai 1871, un soldat
            écrit ce qu’il voit et ce qu’il refuse de croire.
          </p>
        </Reveal>

        <NotifyForm />
      </section>
    </>
  );
}
