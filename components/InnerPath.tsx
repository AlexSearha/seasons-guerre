import { site } from "@/lib/site";

/** Encart vers le premier projet de Seasons, aux couleurs de The Inner Path (bleu nuit, vert mousse). */
export default function InnerPath() {
  return (
    <aside className="innerpath" aria-labelledby="innerpath-titre">
      <a className="innerpath-card" href={site.innerPathUrl}>
        {/* Branches qui reprennent le monde gagné par la nature */}
        <svg className="innerpath-vines" viewBox="0 0 400 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M400 30 C340 40 320 80 270 90 C230 98 210 130 170 140" strokeWidth="1.6" />
            <path d="M400 120 C360 120 340 150 300 160 C270 168 250 190 230 200" strokeWidth="1.4" />
            <path d="M330 52 C320 40 322 28 334 22" strokeWidth="1.2" />
            <path d="M285 88 C280 72 288 62 300 60" strokeWidth="1.2" />
            <path d="M330 140 C326 126 334 116 346 114" strokeWidth="1.1" />
          </g>
          <g fill="currentColor">
            <path d="M334 22 c8 -6 18 -4 20 2 c-8 6 -16 6 -20 -2z" />
            <path d="M300 60 c8 -6 18 -4 20 2 c-8 6 -16 6 -20 -2z" />
            <path d="M346 114 c8 -6 18 -4 20 2 c-8 6 -16 6 -20 -2z" />
            <path d="M240 96 c-6 -8 -4 -18 2 -20 c6 8 6 16 -2 20z" />
            <path d="M200 132 c-6 -8 -4 -18 2 -20 c6 8 6 16 -2 20z" />
            <path d="M270 166 c-6 -8 -4 -18 2 -20 c6 8 6 16 -2 20z" />
          </g>
        </svg>

        <div className="innerpath-txt">
          <div className="innerpath-k">Du même auteur · la première saga de Seasons</div>
          <h3 id="innerpath-titre">The Inner Path</h3>
          <p>
            Chris fuit la civilisation. Sur sa route, il croise Neil, un vieil homme qui arpente les chemins depuis bien
            longtemps.
          </p>
          <div className="innerpath-meta">Fiction audio post-apocalyptique · orchestre et metal progressif · 5 épisodes</div>
        </div>

        <span className="innerpath-btn">
          Découvrir The Inner Path <span aria-hidden="true">→</span>
        </span>
      </a>
    </aside>
  );
}
