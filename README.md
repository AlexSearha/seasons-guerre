# 1871 : les cendres et le sang — site teaser

Site d’attente du projet **1871 : les cendres et le sang** (Seasons).
Next.js 16 (App Router) · React 19 · TypeScript · CSS simple, sans dépendance supplémentaire.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs
npm run dev                  # http://localhost:3000
```

Mise en production :

```bash
npm run build
npm start
```

Le projet se déploie tel quel sur Vercel (ajouter les variables de `.env.example` dans les réglages du projet).
Node.js 20.9 ou plus récent est requis.

## Structure

```
app/
  layout.tsx          polices (next/font), métadonnées, <html lang="fr">
  page.tsx            ordre des sections
  globals.css         tout le style
  api/notify/route.ts inscription « Recevoir la dépêche » → NOTIFY_ENDPOINT
components/
  Intro.tsx           titre + phrase de présentation + tampon « Bientôt »
  Parcours.tsx        section carte + frise des étapes (mobile)
  ParcoursMap.tsx     carte animée (client) : démarre à l’écran, bouton « Rejouer »
  Rapports.tsx        extrait du carnet, chiffres, légende, vidéo, formulaire
  NotifyForm.tsx      formulaire d’inscription (client)
  YouTubeLite.tsx     lecteur YouTube chargé au clic (client)
  Reveal.tsx          apparition au défilement (client)
  TopBar.tsx
lib/
  site.ts             liens, textes généraux, réglages YouTube
  parcours.ts         TOUTES les données de la carte : tracés, lieux, dates, incendies, étapes
```

## Modifier la carte

Tout se règle dans `lib/parcours.ts` :

- `routes` : segments du parcours (tracé SVG, délai et durée d’animation) ;
- `places` / `dates` : textes posés sur la carte (coordonnées dans un repère 1000 × 660) ;
- `fires` : incendies ;
- `etapes` : frise affichée sous la carte sur mobile.

Les délais sont en secondes à partir du moment où la carte apparaît à l’écran.

## Formulaire d’inscription

1. Créer un formulaire sur un service comme Formspree.
2. Mettre son adresse dans `NOTIFY_ENDPOINT` (fichier `.env.local` ou réglages de l’hébergeur).

L’adresse reste côté serveur. Un champ piège invisible filtre les robots les plus simples.
