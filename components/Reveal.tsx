"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Renvoie une référence et `true` dès que l’élément entre à l’écran. */
export function useReveal<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown] as const;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Décalage d’apparition, en secondes. */
  delay?: number;
}

/** Carte (<article>) qui apparaît en fondu au défilement. */
export default function Reveal({ children, className = "", delay }: RevealProps) {
  const [ref, shown] = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className={`${className} reveal${shown ? " in" : ""}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </article>
  );
}
