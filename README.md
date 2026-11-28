# 1871 : les cendres et le sang — site teaser

Site d’attente du projet **1871 : les cendres et le sang** (Seasons).
Next.js 16 (App Router) · React 19 · TypeScript · CSS simple, sans dépendance supplémentaire.

## Deux versions dans le même projet

| `NEXT_PUBLIC_PHASE` | Ce qui s’affiche |
|---|---|
| `soon` (par défaut) | **Site d’attente** : affiche plein écran (gravure + titre + accroche), extrait du carnet, coulisses, inscription |
| `sortie` | **Sortie officielle** : titre, plan de Paris animé avec le parcours d’Aristide, rapports, inscription |

Pour passer à la sortie : mettre `NEXT_PUBLIC_PHASE=sortie` chez l’hébergeur puis redéployer.

### Image de l’affiche

`public/hero.jpg` est une **illustration provisoire** (ruines en flammes, façon gravure).
Remplacez-la par votre gravure ou photo d’époque, au même nom, en paysage, 2400 px de large environ.
Le cadrage se règle avec `object-position` dans `.affiche-img img` (`app/globals.css`).

## Référencement

- `lib/seo.ts` : titre, description, mots-clés (Seasons, Seasons Novel, SeasonsNovel, 1870, 1871, Guerre, The Inner Path…), profils officiels et données structurées schema.org (groupe + œuvre).
- `app/sitemap.ts` et `app/robots.ts` : `/sitemap.xml` et `/robots.txt` générés automatiquement.
- `public/og.jpg` : image d’aperçu lors des partages (1200 × 630).
- `app/favicon.ico`, `app/icon.svg`, `app/icon.png`, `app/apple-icon.png`, `app/manifest.ts` : icônes d’onglet, d’écran d’accueil (iPhone, Android) et de favori.
- Le pied de page contient une phrase de présentation visible, qui compte davantage pour Google que la balise « keywords ».

Après la mise en ligne, déclarez le site dans Google Search Console et Bing Webmaster Tools et soumettez `/sitemap.xml`.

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
  Affiche.tsx         [soon] écran d’ouverture : gravure, titre, accroche
  Coulisses.tsx       [soon] grande section vidéo + boutons S’abonner / Toutes les vidéos
  Teaser.tsx          [soon] coulisses, extrait du carnet, inscription
  Embers.tsx          braises animées
  LegendIcons.tsx     symboles de la légende du plan (mêmes traits que la carte)
  Intro.tsx           titre + phrase de présentation + tampon « Bientôt »
  Parcours.tsx        section carte + frise des étapes (mobile)
  ParcoursMap.tsx     carte animée (client) : démarre à l’écran, bouton « Rejouer »
  Rapports.tsx        extrait du carnet, chiffres, légende, vidéo, formulaire
  NotifyForm.tsx      formulaire d’inscription (client)
  YouTubeLite.tsx     lecteur YouTube chargé au clic (client)
  Reveal.tsx          apparition au défilement (client)
  TopBar.tsx
lib/
  site.ts             phase, liens, textes (accroche, présentation), réglages YouTube
  youtube.ts          miniature : dernière vidéo de la chaîne (flux RSS, relu toutes les heures)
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
