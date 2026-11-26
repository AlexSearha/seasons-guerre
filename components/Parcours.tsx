import { etapes } from "@/lib/parcours";
import ParcoursMap from "./ParcoursMap";

export default function Parcours() {
  return (
    <section className="hero" id="parcours" aria-labelledby="parcours-titre">
      <div className="maphead">
        <div className="kick2">Carnet de route · avril – mai 1871</div>
        <h3 id="parcours-titre">Le parcours d’Aristide</h3>
      </div>
      <ParcoursMap />
      {/* Frise lisible sur mobile, où la carte n’affiche que les dates */}
      <ol className="etapes">
        {etapes.map((e) => (
          <li key={e.date} className={e.feu ? "f" : undefined}>
            <b>{e.date}</b>
            <span>
              {e.texte}
              {e.secret && (
                <>
                  {" "}
                  <span className="rd">{e.secret}</span>
                </>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
