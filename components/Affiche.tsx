import Image from "next/image";
import { site } from "@/lib/site";
import Embers from "./Embers";

/** Écran d’ouverture du site « soon » : la gravure en plein écran et le titre par-dessus. */
export default function Affiche() {
  return (
    <header className="affiche">
      <div className="affiche-img">
        <Image src="/backdrop.png" alt="" fill priority sizes="100vw" />
      </div>
      <Embers />
      <div className="affiche-txt">
        <div className="kick2">{site.author} présente</div>
        <h1>1871</h1>
        <h2>Les cendres et le sang</h2>
        <p className="pitch">{site.pitch}</p>
        <p className="tagline">{site.tagline}</p>
        <div className="stamp">BIENTÔT</div>
        <div>
          <a className="cta" href="#coulisses">
            <span aria-hidden="true">▶</span> Voir les coulisses
          </a>
        </div>
      </div>
    </header>
  );
}
