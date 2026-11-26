/**
 * Données de la carte « Le parcours d’Aristide ».
 * Coordonnées dans le repère du SVG (1000 × 660). Les délais sont en secondes
 * à partir du moment où la carte apparaît à l’écran.
 */
export type Anchor = "start" | "middle" | "end";

export interface Route {
  d: string;
  delay: number;
  duration: number;
  /** Hors les murs (trait fin) ou dans Paris (trait épais). */
  kind: "outside" | "paris";
  /** Déplacement secondaire (reconnaissance), affiché plus pâle. */
  faint?: boolean;
}

export interface MapText {
  x: number;
  y: number;
  text: string;
  delay: number;
  anchor?: Anchor;
}

export interface Point {
  x: number;
  y: number;
  delay: number;
}

export interface Fire extends Point {
  r: number;
}

export interface Etape {
  date: string;
  texte: string;
  feu?: boolean;
  /** Partie caviardée, affichée sous forme de bande. */
  secret?: string;
}

export const routes: Route[] = [
  // Hors les murs : avril – début mai
  { kind: "outside", d: "M60 572 C110 600 150 615 185 618", duration: 0.7, delay: 3.78 },
  { kind: "outside", d: "M190 612 C230 590 270 570 298 556", duration: 0.7, delay: 4.28 },
  { kind: "outside", d: "M300 562 C300 578 296 590 290 600", duration: 0.5, delay: 4.71 },
  // Entrée dans Paris : 22 mai
  { kind: "paris", d: "M290 600 C270 540 250 500 248 468", duration: 0.7, delay: 5.65 },
  { kind: "paris", d: "M252 462 C285 430 315 400 340 376", duration: 0.6, delay: 6.08 },
  { kind: "paris", d: "M343 372 C370 360 395 348 414 340", duration: 0.5, delay: 6.44 },
  { kind: "paris", d: "M414 336 C400 325 390 316 383 308", duration: 0.4, delay: 6.73 },
  { kind: "paris", d: "M386 302 C400 292 415 286 430 283", duration: 0.4, delay: 6.94 },
  { kind: "paris", d: "M436 284 C460 290 480 294 500 294", duration: 0.5, delay: 7.23, faint: true },
  // 28 mai
  { kind: "paris", d: "M815 378 C812 340 800 300 792 278", duration: 0.5, delay: 9.9 },
  { kind: "paris", d: "M788 280 C780 295 772 306 766 316", duration: 0.4, delay: 10.26 },
];

export const dots: Point[] = [
  { x: 185, y: 618, delay: 4.21 },
  { x: 300, y: 556, delay: 4.71 },
  { x: 290, y: 600, delay: 5.07 },
  { x: 248, y: 465, delay: 6.01 },
  { x: 433, y: 282, delay: 7.09 },
  { x: 815, y: 384, delay: 9.82 },
];

/** Noms de lieux (italique). Masqués sur mobile, où la frise des étapes prend le relais. */
export const places: MapText[] = [
  { x: 30, y: 560, text: "← Versailles", delay: 3.78 },
  { x: 178, y: 640, text: "Meudon", delay: 4.21, anchor: "end" },
  { x: 312, y: 548, text: "cimetière d’Issy", delay: 4.71 },
  { x: 302, y: 612, text: "gare de Clamart", delay: 5.07 },
  { x: 232, y: 452, text: "Point du Jour", delay: 6.01, anchor: "end" },
  { x: 330, y: 392, text: "pont de Grenelle", delay: 6.37, anchor: "end" },
  { x: 404, y: 358, text: "Champ de Mars", delay: 6.66, anchor: "end" },
  { x: 372, y: 302, text: "Trocadéro", delay: 6.87, anchor: "end" },
  { x: 433, y: 270, text: "écuries impériales", delay: 7.09, anchor: "middle" },
  { x: 478, y: 320, text: "pont de la Concorde", delay: 7.45, anchor: "middle" },
  { x: 536, y: 346, text: "Cour des comptes", delay: 7.81, anchor: "middle" },
  { x: 560, y: 272, text: "Tuileries · Finances", delay: 8.31, anchor: "middle" },
  { x: 640, y: 298, text: "Hôtel de Ville", delay: 8.6, anchor: "middle" },
  { x: 690, y: 442, text: "greniers d’abondance", delay: 8.96, anchor: "end" },
  { x: 826, y: 402, text: "place du Trône", delay: 9.82 },
  { x: 804, y: 262, text: "rue Ménilmontant", delay: 10.18 },
];

export const dates: MapText[] = [
  { x: 200, y: 640, text: "3 AVRIL", delay: 4.21 },
  { x: 312, y: 532, text: "29 AVRIL", delay: 4.71 },
  { x: 302, y: 594, text: "5 MAI", delay: 5.07 },
  { x: 232, y: 436, text: "22 MAI · 4 H", delay: 6.01, anchor: "end" },
  { x: 560, y: 256, text: "NUIT DU 23 MAI", delay: 8.1, anchor: "middle" },
  { x: 690, y: 458, text: "26 MAI", delay: 8.96, anchor: "end" },
  { x: 826, y: 418, text: "28 MAI", delay: 9.82 },
];

export const fires: Fire[] = [
  { x: 417, y: 339, r: 14, delay: 6.66 }, // Champ de Mars, 22 mai
  { x: 530, y: 316, r: 20, delay: 7.81 }, // Cour des comptes
  { x: 548, y: 290, r: 20, delay: 8.02 }, // Finances
  { x: 556, y: 304, r: 30, delay: 8.31 }, // Tuileries
  { x: 636, y: 333, r: 30, delay: 8.6 }, // Hôtel de Ville
  { x: 697, y: 379, r: 18, delay: 8.96 }, // greniers d’abondance, 26 mai
];

export const ruinsDelay = 5.29;
export const roquetteDelay = 10.54;

export const etapes: Etape[] = [
  { date: "3 avril", texte: "Bois de Meudon, premiers tirs sur les insurgés" },
  { date: "29 avril", texte: "Attaque de nuit du cimetière d’Issy" },
  { date: "5 mai", texte: "Gare de Clamart" },
  { date: "22 mai · 4 h", texte: "Entrée dans Paris par le Point du Jour, Champ de Mars, Trocadéro" },
  { date: "Nuit du 23 mai", texte: "Tuileries, Cour des comptes, Hôtel de Ville en flammes", feu: true },
  { date: "26 mai", texte: "Les greniers d’abondance fument encore", feu: true },
  { date: "28 mai", texte: "Place du Trône, rue Ménilmontant, La Roquette :", secret: "à paraître" },
];
