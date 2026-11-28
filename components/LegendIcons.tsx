/** Petits symboles de légende, dessinés comme sur la carte. */
export function IconParcours() {
  return (
    <svg className="lg" viewBox="0 0 34 12" aria-hidden="true">
      <path d="M2 6 H26" stroke="#d2442a" strokeWidth="3" strokeLinecap="round" />
      <path d="M25 1.5 L32 6 L25 10.5 z" fill="#d2442a" />
    </svg>
  );
}

export function IconFeu() {
  return (
    <svg className="lg" viewBox="0 0 34 12" aria-hidden="true">
      <defs>
        <radialGradient id="lgf">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".35" stopColor="#ffb14e" />
          <stop offset=".7" stopColor="#e0562a" stopOpacity=".5" />
          <stop offset="1" stopColor="#e0562a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="17" cy="6" r="6" fill="url(#lgf)" />
    </svg>
  );
}

/** Même rendu que l’enceinte du plan : trait plein + pointillé épais semi-transparent. */
export function IconEnceinte() {
  return (
    <svg className="lg" viewBox="0 0 34 12" aria-hidden="true">
      <path d="M1 6 H33" stroke="#cdb48a" strokeWidth="6" strokeDasharray="2 9" opacity=".5" />
      <path d="M1 6 H33" stroke="#cdb48a" strokeWidth="2.2" />
    </svg>
  );
}

export function IconFin() {
  return (
    <svg className="lg" viewBox="0 0 34 12" aria-hidden="true">
      <path d="M12 1 l10 10 M22 1 l-10 10" stroke="#d2442a" strokeWidth="2.5" />
    </svg>
  );
}
