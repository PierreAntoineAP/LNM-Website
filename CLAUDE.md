# LNM Website — CLAUDE.md

## Contexte du projet

Refonte complète du site de **Lyon Natation Métropole** (https://www.lyonnatationmetropole.com/), club de natation fondé en 1928, 2185 licenciés, 6 piscines à Lyon.

L'ancien site était sur Wix. Le nouveau est construit avec **Next.js 16 + Sanity CMS**, hébergé sur **Cloudflare Pages**. L'objectif est un site vitrine rapide, avec un bon SEO, et dont le contenu peut être modifié par les responsables du club sans toucher au code (via Sanity Studio).

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Framework | Next.js 16 (App Router) |
| Langage | TypeScript |
| Style | CSS custom (variables CSS) — pas de classes Tailwind dans le JSX |
| Animations | CSS transitions + IntersectionObserver (scroll reveal), pattern identique au projet HeliovaWebsite |
| CMS | Sanity (à brancher — contenu mocké en attendant dans `src/data/`) |
| Hébergement | Cloudflare Pages |
| Polices | Bebas Neue (display), Inter (body) via next/font/google |

## Workflow Git

- **`main`** — branche de production, **protégée**. Aucun push direct autorisé. Tout passe par une Pull Request depuis `develop`.
- **`develop`** — branche de développement quotidien. C'est ici qu'on travaille.
- Pour chaque feature ou fix : créer une branche depuis `develop` (`feature/nom-feature` ou `fix/nom-fix`), puis PR vers `develop`.
- Les PRs vers `main` se font depuis `develop` quand une version est stable.

```
feature/xxx ─┐
             ├─► develop ─► main (via PR)
fix/xxx ─────┘
```

## Structure du projet

```
src/
├── app/
│   ├── globals.css          ← Tous les styles CSS (design tokens, composants)
│   ├── layout.tsx           ← Polices, metadata, Navbar + Footer globaux
│   └── page.tsx             ← Page d'accueil (client component, active scroll reveal)
├── components/
│   ├── Navbar.tsx           ← Fixe, transparente → opaque au scroll
│   ├── Hero.tsx             ← Slider vidéo 3 slides, animation lettres, dots
│   ├── HeroAnimated.tsx     ← Cascade lettre par lettre (identique Heliova)
│   ├── Actualites.tsx       ← Carousel article : texte gauche / image droite
│   ├── Stats.tsx            ← 4 chiffres clés avec count-up au scroll
│   ├── Timeline.tsx         ← Historique 1928→2026, ligne qui se remplit au scroll
│   ├── Activites.tsx        ← Grille 3×2 des activités du club
│   ├── Piscines.tsx         ← 6 piscines avec photo + lien Google Maps
│   ├── InscriptionCTA.tsx   ← Bandeau d'appel à l'inscription
│   ├── Partenaires.tsx      ← Logos partenaires (grayscale → couleur au hover)
│   └── Footer.tsx           ← 4 colonnes + liens réseaux sociaux
├── data/
│   └── actualites.ts        ← Articles mockés (à remplacer par requêtes Sanity)
└── hooks/
    └── useScrollReveal.ts   ← IntersectionObserver pour les classes .reveal
```

## Conventions de style

**Ne pas utiliser de classes Tailwind dans le JSX.** Le projet utilise du CSS custom avec des variables CSS dans `globals.css`. Tailwind est installé mais uniquement pour la directive `@import "tailwindcss"` (reset de base).

Les design tokens sont dans `:root` :
```css
--blue, --blue-dark, --blue-mid, --blue-light  /* Couleurs principales */
--red                                           /* Accent rouge LNM */
--font-display                                  /* Bebas Neue */
--font-body                                     /* Inter */
```

Les classes CSS suivent une convention BEM légère : `.composant__element--modificateur`.

Les animations scroll utilisent les classes `.reveal`, `.reveal-left`, `.reveal-right` — elles deviennent `.is-visible` via IntersectionObserver quand elles entrent dans le viewport.

## Contenu mocké → Sanity

Le contenu est actuellement statique dans `src/data/`. Quand Sanity sera branché :
- Les articles (`src/data/actualites.ts`) → schéma `article` Sanity
- Les activités (en dur dans `Activites.tsx`) → schéma `activite` Sanity
- Les piscines (en dur dans `Piscines.tsx`) → schéma `piscine` Sanity
- Les partenaires (en dur dans `Partenaires.tsx`) → schéma `partenaire` Sanity

## Images & médias

Les images sont dans `public/images/` et les vidéos hero dans `public/videos/`. Ces assets sont à fournir — le site fonctionne sans eux mais les sections correspondantes seront vides.

Nommage attendu :
- `public/logo-lnm.png` et `public/logo-lnm-white.png`
- `public/images/hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`
- `public/videos/hero-1.mp4`, `hero-2.mp4`, `hero-3.mp4`
- `public/images/actu-1.jpg` … `actu-5.jpg`
- `public/images/piscine-vaise.jpg`, etc.
- `public/images/activite-jardin.jpg`, etc.
- `public/images/partenaire-ffn.png`, etc.

## SEO

Les metadata globales sont dans `src/app/layout.tsx`. Chaque page future doit exporter ses propres `metadata` pour que Next.js génère des balises `<title>` et `<meta description>` spécifiques.

## Commandes utiles

```bash
npm run dev      # Serveur local (port 3000 ou suivant si occupé)
npm run build    # Build de production
npx tsc --noEmit # Vérification TypeScript sans compiler
```
