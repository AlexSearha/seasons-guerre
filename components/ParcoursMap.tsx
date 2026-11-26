"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { dates, dots, fires, places, roquetteDelay, routes, ruinsDelay } from "@/lib/parcours";

/** Variables CSS d’animation : --dl (délai) et --t (durée), en secondes. */
function timing(delay?: number, duration?: number): CSSProperties {
  const style: Record<string, string> = {};
  if (delay !== undefined) style["--dl"] = `${delay}s`;
  if (duration !== undefined) style["--t"] = `${duration}s`;
  return style as CSSProperties;
}

const ENCEINTE =
  "M465 123 L587 89 L669 95 L760 112 L831 146 L868 230 L884 300 L884 390 L866 470 L831 543 L760 560 L669 566 L560 560 L470 530 L384 486 L300 468 L242 458 L238 380 L262 300 L300 250 L352 214 L400 165 Z";
const SEINE =
  "M960 600 C910 575 880 555 846 528 C800 495 772 472 750 458 C710 430 680 390 648 367 C632 356 620 350 600 333 C570 312 540 296 506 294 C470 292 445 292 425 296 C405 300 395 306 380 322 C362 342 350 360 336 380 C310 418 280 450 250 470 C215 493 160 500 110 500 C80 500 50 520 20 560";

export default function ParcoursMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [run, setRun] = useState(0);
  const [heads, setHeads] = useState<ReadonlySet<number>>(() => new Set());

  // L’animation ne démarre qu’une fois la carte à l’écran.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Les pointes de flèche n’apparaissent qu’une fois leur trait dessiné.
  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = routes.map((r, i) =>
      window.setTimeout(
        () => setHeads((prev) => new Set(prev).add(i)),
        reduced ? 0 : (r.delay + r.duration * 0.9) * 1000,
      ),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [visible, run]);

  const replay = () => {
    setHeads(new Set());
    setRun((n) => n + 1);
  };

  return (
    <div ref={ref} className={visible ? "map go" : "map"}>
      {/* key={run} : remonter le SVG relance toutes les animations CSS */}
      <div key={run}>
        <svg
          viewBox="0 0 1000 660"
          role="img"
          aria-label="Plan de Paris en 1871 : le parcours d’Aristide, d’avril au 28 mai, et les incendies qu’il décrit"
        >
          <defs>
            <radialGradient id="fg">
              <stop offset="0" stopColor="#fff1b8" />
              <stop offset=".3" stopColor="#ffb14e" />
              <stop offset=".6" stopColor="#e0562a" stopOpacity=".6" />
              <stop offset="1" stopColor="#e0562a" stopOpacity="0" />
            </radialGradient>
            <marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#d2442a" />
            </marker>
            <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#8c7656" strokeWidth=".6" opacity=".35" />
            </pattern>
          </defs>

          {/* Quadrillage et cadre */}
          <g stroke="#8c7656" strokeWidth=".4" opacity=".25" className="fade" style={timing(0.1)}>
            <path d="M0 80H1000M0 160H1000M0 240H1000M0 320H1000M0 400H1000M0 480H1000M0 560H1000M100 0V660M200 0V660M300 0V660M400 0V660M500 0V660M600 0V660M700 0V660M800 0V660M900 0V660" />
          </g>
          <rect x="8" y="8" width="984" height="644" fill="none" stroke="#8c7656" strokeWidth="1" className="d" pathLength={1} style={timing(undefined, 2)} />
          <rect x="16" y="16" width="968" height="628" fill="none" stroke="#8c7656" strokeWidth=".5" className="d" pathLength={1} style={timing(undefined, 2)} />

          {/* Enceinte de Thiers */}
          <path d={ENCEINTE} fill="url(#hatch)" stroke="#cdb48a" strokeWidth="2.2" className="d" pathLength={1} style={timing(0.3, 2.6)} />
          <path d={ENCEINTE} fill="none" stroke="#cdb48a" strokeWidth="6" strokeDasharray="2 9" opacity=".5" className="fade" style={timing(2.6)} />

          {/* Seine */}
          <path d={SEINE} fill="none" stroke="#6d8a94" strokeWidth="12" strokeLinecap="round" opacity=".55" className="d" pathLength={1} style={timing(1, 2.4)} />
          <path d={SEINE} fill="none" stroke="#a9c2c8" strokeWidth="1.2" opacity=".6" className="d" pathLength={1} style={timing(1.1, 2.4)} />
          <ellipse cx="616" cy="345" rx="16" ry="5" fill="#cdb48a" opacity=".55" transform="rotate(32 616 345)" className="fade" style={timing(3)} />
          <ellipse cx="640" cy="362" rx="9" ry="4" fill="#cdb48a" opacity=".55" transform="rotate(36 640 362)" className="fade" style={timing(3)} />

          {/* Grands axes */}
          <g fill="none" stroke="#8c7656" strokeWidth="1.1" opacity=".6">
            <path d="M352 214 L430 260 L510 282 L600 300 L700 330 L815 384" className="d" pathLength={1} style={timing(2, 1.6)} />
            <path d="M596 110 L600 200 L620 300 L640 420 L669 560" className="d" pathLength={1} style={timing(2.2, 1.6)} />
            <path d="M465 160 L560 200 L680 210 L790 240" className="d" pathLength={1} style={timing(2.4, 1.6)} />
          </g>

          {/* Repères généraux */}
          <g className="fade" style={timing(3.2)}>
            <text className="lbl" x="596" y="165" textAnchor="middle">MONTMARTRE</text>
            <text className="lbl" x="745" y="212" textAnchor="middle">BELLEVILLE</text>
            <text className="lbl" x="560" y="505" textAnchor="middle">QUARTIER LATIN</text>
            <text className="lbl i" x="930" y="625" textAnchor="end">la Seine</text>
          </g>

          {/* Saint-Cloud en ruines */}
          <g className="fade" style={timing(ruinsDelay)}>
            <path d="M120 372 l10 -10 l6 6 l8 -12 l6 16 z" fill="#8c7656" opacity=".8" />
            <text className="lbl i" x="140" y="392" textAnchor="middle" style={{ fontSize: 13 }}>Saint-Cloud en ruines</text>
          </g>

          {/* Parcours d’Aristide */}
          <g fill="none" stroke="#d2442a" strokeLinecap="round">
            {routes.map((r, i) => (
              <path
                key={r.d}
                d={r.d}
                strokeWidth={r.kind === "outside" ? 2.6 : 3.2}
                opacity={r.faint ? 0.75 : undefined}
                className="d"
                pathLength={1}
                markerEnd={heads.has(i) ? "url(#ar)" : undefined}
                style={timing(r.delay, r.duration)}
              />
            ))}
          </g>
          {dots.map((p) => (
            <circle key={`${p.x}-${p.y}`} className="fade" cx={p.x} cy={p.y} r="4" fill="#d2442a" style={timing(p.delay)} />
          ))}

          {/* Incendies */}
          {fires.map((f) => (
            <g key={`${f.x}-${f.y}`} className="fire" style={timing(f.delay)}>
              <circle className="g" cx={f.x} cy={f.y} r={f.r} fill="url(#fg)" />
            </g>
          ))}

          {places.map((t) => (
            <text key={t.text} className="lbl i fade" x={t.x} y={t.y} textAnchor={t.anchor ?? "start"} style={{ ...timing(t.delay), fontSize: 13 }}>
              {t.text}
            </text>
          ))}
          {dates.map((t) => (
            <text key={t.text} className="date fade" x={t.x} y={t.y} textAnchor={t.anchor ?? "start"} style={timing(t.delay)}>
              {t.text}
            </text>
          ))}

          {/* La Roquette */}
          <g className="fade" style={timing(roquetteDelay)}>
            <path d="M756 314 l14 14 M770 314 l-14 14" stroke="#d2442a" strokeWidth="3" />
            <text className="lbl" x="763" y="346" textAnchor="middle" style={{ fontSize: 13, fill: "#f1dfba" }}>LA ROQUETTE</text>
          </g>

          {/* Rose des vents */}
          <g transform="translate(900 92)" className="fade rose" style={timing(3.4)} stroke="#cdb48a" fill="none">
            <circle r="34" strokeWidth=".8" />
            <circle r="26" strokeWidth=".4" />
            <path d="M0 -44 L6 0 L0 44 L-6 0Z" fill="#cdb48a" fillOpacity=".25" />
            <path d="M-44 0 L0 6 L44 0 L0 -6Z" fill="#cdb48a" fillOpacity=".12" />
            <text x="0" y="-50" textAnchor="middle" className="lbl" stroke="none" style={{ fontSize: 13 }}>N</text>
          </g>

          {/* Cartouche */}
          <g className="fade cart" style={timing(3.6)}>
            <rect x="34" y="34" width="372" height="78" fill="#120c08cc" stroke="#8c7656" />
            <text className="lbl" x="48" y="62" style={{ fontSize: 16 }}>PLAN DE PARIS</text>
            <text className="lbl i" x="48" y="84" style={{ fontSize: 14 }}>et de ses fortifications</text>
            <text className="date" x="48" y="102" style={{ fill: "#8c7656" }}>AVRIL – MAI 1871 · CARNET DE ROUTE</text>
          </g>
        </svg>
        <button className="replay" type="button" onClick={replay}>
          ↻ Rejouer le parcours
        </button>
      </div>
    </div>
  );
}
