# hien-design-tokens (`@hien/design-tokens`)

Brand design tokens for [Gauthier Hien](https://github.com/gauthierhien) projects. Shared visual source of truth for the hien.design sites: runtime tokens for Tailwind v4, plus the shared Astro Header and Footer. No build step.

## Install

Via Git tag (recommended until npm publish):

```bash
pnpm add github:gauthierhien/hien-design-tokens#v1.3.0
```

## Usage (Tailwind v4)

```css
@import "@hien/design-tokens/theme.css";
@import "tailwindcss";
```

Load **Geist** and **Geist Mono** in the consuming app (e.g. `@fontsource-variable/geist` + mono). Fonts are not bundled here.

Then use token-backed utilities: `bg-background`, `text-foreground`, `text-accent`, `border-border`, `bg-status`, `font-sans`, `font-mono`, plus the type scale (`text-h1` … `text-h4`, `text-body`, `text-body-prose`, `text-lead`, `text-label`) and the page grid (`page-grid`, `page-grid-content`, see DESIGN.md > Layout). For local inverted surfaces, wrap with `.theme-dark`.

Dark mode (opt-in) : `<html data-theme="dark">` force le mode sombre, `data-theme="auto"` suit le système. Fond de page noir pur, variante Tailwind `dark:` disponible. Sans attribut, le site reste en clair.

## Composants partagés (Astro)

Le squelette vit ici, le contenu vit dans le Keystatic de chaque site.

```ts
// keystatic.config.ts
import { footerSingleton, headerSingleton } from "@hien/design-tokens/keystatic";
// singletons: { header: headerSingleton, footer: footerSingleton, ... }
```

```astro
---
import { getEntry } from "astro:content";
import Header from "@hien/design-tokens/Header.astro";
import Footer from "@hien/design-tokens/Footer.astro";
const header = await getEntry("header-data", "index");
const footer = await getEntry("footer-data", "index");
---
<Header currentSite="playground" tagline={header?.data?.tagline} />
<Footer currentSite="playground" {...footer?.data} />
```

- `currentSite` (`home`, `playground`, `apps`, `cv`) : le logo pointe en relatif vers le site courant ; la navigation entre sites du footer liste les trois autres sites, en absolu, jamais le site courant (depuis v1.20.0) (`@hien/design-tokens/sites`).
- Header : `tagline`, `logo` (image du CMS) ou `logoSrc` (défaut `/gauthier-hien-logo.svg`), `logoAlt`, `logoHref`.
- Footer : `availabilityLabel`, `isAvailable` (décoché : ligne masquée), `heading` (un « ? » coupe le titre, la suite passe en blanc translucide et vitré), `ctaLabel`, `ctaEmail` ou `ctaHref`, `navLinks`, `credit`. Options de structure : `showSiteNav` (navigation Portfolio, Playground, Indie Apps, CV ; les `navLinks` du CMS, LinkedIn et Mail par défaut, forment un second groupe en dessous, sans doublon vers l'accueil d'un site), `homeLink` (lien Home en tête des liens du CMS), `externalInNewTab`, `showTime` (heure de Paris), `meshFixed` (fond fixé au viewport). Slot `background` : remplace le mesh par un autre calque, sur le même fond noir. Les liens sont les mêmes sur toutes les pages d'un site (aucun lien masqué selon la page courante).
- Peer dependencies côté site : `astro`, `@keystatic/core`, `@lucide/astro`, `@paper-design/shaders`, `swiper` (pour le Carousel et le CardDeck).

Autres composants (v1.4.0) :

| Import | Rôle | Props principales |
| --- | --- | --- |
| `Button.astro` | Bouton pilule pleine largeur, pastille flèche ; `secondary` (v1.22.0) : même gabarit en plus discret, sous un bouton principal, pastille sans filet (v1.23.0) | `href`, `label`, `hoverLabel`, `variant` (`outline`, `overlay`, `compact`, `secondary`), `icon` (`arrow`, `plus`, `copy`, ou slot `icon`), `mono`, `as` (`button` : action sans lien, attributs `data-*`/`aria-*` transmis), `size` (`md`, `lg`), `target`, `meshTrigger` |
| `Tag.astro` | Badge mono en capitales | slot, `class` (défaut `mb-4`) |
| `ImageWide.astro` | Image large (carrée sur mobile, 16:9 dès md), légende et lien optionnels, ou Lightbox | `image`, `alt`, `caption`, `href`, `target`, `fit` (`contain`, `cover`), `padding`, `responsive`, `lightbox` |
| `ImageSquare.astro` | Image carrée, légende et lien optionnels, ou Lightbox | mêmes props qu'ImageWide |
| `SectionHeader.astro` | En-tête de section : badge, titre, texte (tous optionnels), slot `aside` | `tag`, `heading`, `body`, `bleed`, `align` (`modules` ou `page`) |
| `SectionAction.astro` | Grand bouton « Discover » sous une section, vers une page détail (v1.28.0, remplace le lien « Learn more » à la suite du texte). Rendu par les sections qui reçoivent `link` | `link` (`href`, `label`, `ariaLabel`, `target`), `heading`, `bleed`, `align` (`modules` ou `page`) |
| `SectionStatement.astro` | Section grand texte (taille h2) sur `page-grid-content` : manifeste, accroche sous un hero, ou témoignage centré avec légende | `heading`, `body` (optionnels), `caption`, `align` (`left`, `center` dès md), `quote` (figure + blockquote), `class` |
| `SectionImageWide.astro` | Section image large + en-tête dessus ou dessous (Module A) | `image`, `fit`, `caption`, `href`, `tag`, `heading`, `body`, `link`, `headerPosition` |
| `SectionImageGrid.astro` | Section grille d'images (1 image : large ; sinon carrés), visionneuse, pilule « + » (Modules B et D, médias du playground) | `items` (images ou `{ image, caption, href }`), `columns`, `fit` (`contain` par défaut, `cover` bord à bord pour les photos), `lightbox`, `cta`, `tag`, `heading`, `body`, `link` |
| `Lightbox.astro` | Visionneuse plein écran ; sur téléphone, l'image prend toute la place disponible | `id`, `images` |
| `Thumbnail.astro` | Vignette d'image sur fond muted (brique de base) | `image`, `alt`, `aspect` (`square`, `video`, `wide`), `padding` (`15%`, `3rem`, `none`), `href` |
| `Carousel.astro` | Section carrousel Swiper : SectionHeader + flèches, slides en ImageWide | `items` (`image`, `title`, `link`, `fit` : `contain` par défaut avec marge, `cover` pour remplir la vignette sans marge), `tag`, `heading`, `body`, `link`, `align` (`modules` par défaut : grille à 6 colonnes de la home ; `page` : calé sur `page-grid-content`) |
| `CardDeck.astro` (v1.27.0) | Section de cartes : paquet à faire glisser sous md (Swiper, effet cards), grille dès md (trois cartes inclinées, ou grille droite au-delà) | `items` (props de `Card`), `tag`, `heading`, `body`, `link`, `align` (`page` par défaut, comme sur cv ; `modules` : en-tête calé sur la home du portfolio), `class` |
| `Card.astro` (v1.27.0) | Carte bordée, 3:4 sans média ; avec média, il occupe le haut de la carte, sur un seul fond (`background-muted`) pour toute la carte. Toute la carte est cliquable avec `href` | `title`, `body`, `image`, `video`, `alt`, `fit` (`contain`, `cover`), `clip` (clip-path du média, ex. coins d'un écran), `href`, `linkLabel` |
| `device-screen` (v1.27.0) | Coins réels des écrans Apple (corner smoothing de 60) pour une capture ou une vidéo d'écran | `screenClipPath(device)` (valeur de `clip-path`), `screenOutline(device)` (points en %), `Device` : `iphone`, `ipad`, `duo`, `mac-window`, `mac-wide` |
| `LoopVideo.astro` | MP4 muet en boucle à la place d'une image (poster = l'image), chargé à l'approche du viewport, en pause hors écran, sans autoplay avec `prefers-reduced-motion` (poster + contrôles) | `src`, `poster`, `label`, `eager`, `class` |
| `ArtImage.astro` | Image à deux recadrages : carré sous md, paysage au-dessus (`<picture>`, WebP, srcset). Utilisée par `Thumbnail` quand `imageSquare` est fourni avec `aspect="video"` | `image`, `imageSquare`, `alt`, `widths`, `sizes`, `class`, `loading` |

`Thumbnail`, `ImageWide`, `MediaFigure` et `Carousel` (items) acceptent `imageSquare` : un recadrage carré affiché sur mobile (vignette carrée) à la place du centre de l'image paysage. Sans `imageSquare`, rien ne change.
| `MeshBackground.astro` | Fond animé (shader mesh, grain), sombre ou clair, effet arc-en-ciel ou halo (`spotlight` : mêmes couleurs, révélées autour du pointeur, sans déclencheur) | `tone` (`dark`, `light`), `effect` (`rainbow`, `spotlight`), `pose` (0 à 2), `fixed`, `blackGrain` ; parent `[data-mesh-root]`, déclencheurs `[data-mesh-trigger]` (la racine peut l'être elle-même) |

### Vidéos en boucle (v1.9.0)

`Thumbnail`, `ImageWide`, `ImageSquare`, `SectionImageWide`, `SectionImageGrid` (items), `Carousel` (items) et `Lightbox` (images) acceptent une prop `video` optionnelle : le chemin public d'un MP4. Il remplace l'image, qui devient son poster, dans le même cadre (fit, padding, ratio). Sans `video`, rien ne change. Même comportement que sur apps.hien.design.

```ts
// keystatic.config.ts : MP4 rangé dans public/videos/<folder>
import { loopVideoField } from "@hien/design-tokens/keystatic";
video: loopVideoField("Video (MP4)", { folder: "projects" }),

// src/content.config.ts
video: z.string().nullable().optional(),

// astro.config.ts : compression en dev, build refusé au-delà de 8 Mo
import videos from "@hien/design-tokens/videos";
integrations: [/* ... */, videos()],
```

Côté site : `pnpm add -D ffmpeg-static`, `ffmpeg-static: true` dans `allowBuilds` (`pnpm-workspace.yaml`), et le script `"videos": "node node_modules/@hien/design-tokens/components/videos.js"` pour tout recompresser à la main. Chaque MP4 est réencodé une fois (H.264, sans son, 1920 px max, faststart).

### Socle partagé (v1.12.0)

```css
/* src/styles/global.css */
@import "@hien/design-tokens/theme.css";
@import "tailwindcss";
@plugin "@tailwindcss/typography";          /* si prose.css */
@import "@hien/design-tokens/base.css";    /* h1 à h4, p, li, strong, span mono, ::selection */
@import "@hien/design-tokens/prose.css";   /* prose-custom (corps MDX) */
```

```ts
// src/content.config.ts : jumeaux Zod des singletons Header et Footer
import { headerDataSchema, footerDataSchema } from "@hien/design-tokens/content";
const headerData = defineCollection({ loader: glob({ pattern: "index.yaml", base: "./src/content/header-data" }), schema: ({ image }) => headerDataSchema(image) });
const footerData = defineCollection({ loader: glob({ pattern: "index.yaml", base: "./src/content/footer-data" }), schema: () => footerDataSchema() });
```

```astro
<!-- Layout.astro : contenu au-dessus, footer révélé derrière, sans script -->
<body class="min-h-screen flex flex-col">
  <PageShell>
    <Header slot="header" />
    <slot />
    <Footer slot="footer" />
  </PageShell>
</body>

<!-- 404.astro : même contenu partout -->
<Layout title="Page not found · Gauthier Hien"><NotFound /></Layout>
```

- Utilities (`theme.css`) : rythme des sections `section-pt`, `section-pb`, `section-py`, `section-mt`, `section-gap` (24 / 48 / 56 / 64 / 72) ; `page-title` ; apparition `motion-fade-up`, `motion-fade-in`, `motion-stagger`, `motion-delay-1`, `motion-delay-2` (rien avec `prefers-reduced-motion`).
- Tokens de mouvement : `--ease-out-expo` (classe `ease-out-expo`), `--duration-hover`, `--duration-enter`, `--duration-enter-slow`, `--duration-enter-item`, `--distance-enter`.
- `@hien/design-tokens/breakpoints` : `BREAKPOINTS`, `mediaUp("md")` pour les scripts.
- `PageShell.astro` : slots `header`, défaut, `footer`, `background`. Ids `#content-wrapper`, `#footer-track`, `#footer-container` ; `--footer-track-overlap` réglable.
- `NotFound.astro` : `title`, `body`, `ctaLabel`, `ctaHref`.
- `CarouselArrows.astro` (`name` → classes `name-prev` / `name-next`) et `SectionText.astro` (paragraphe) pour les carrousels propres à un site.

Le Footer utilise `MeshBackground` et `Button` ; `meshFixed` fixe son fond au viewport (apps.hien.design).
- `theme.css` déclare `@source "./components"` : Tailwind génère les classes des composants sans config.

## Vitrine

`showcase/` est un site Astro statique en anglais (US) (https://tokens.hien.design, non référencé), organisé comme une doc : navigation à gauche (Foundations : colors, typography, grid, animated background ; Components : Header and Footer, buttons, badges, images, sections, carousel), une page par sujet avec exemples et code d’usage, sélecteur System / Light / Dark. Les anciennes adresses en français redirigent vers les nouvelles. Pour ajouter une page : un fichier dans `showcase/src/pages/` et une entrée dans `showcase/src/nav.ts`.

```bash
cd showcase && pnpm install && pnpm dev   # http://localhost:4330
```

## Agents

See [DESIGN.md](./DESIGN.md) for machine-readable tokens and brand rationale ([design.md format](https://github.com/google-labs-code/design.md)).

## Versioning

1. Bump `version` in `package.json` in the PR.
2. Merge into `main`. Two workflows run:
   - `Tag release` (`.github/workflows/tag-release.yml`) creates the `vX.Y.Z` tag on the merge commit if it does not exist yet. Nothing to tag by hand.
   - `Bump sites` pins the four sites on the merge commit and pushes their `main`.

## Polices (v1.13.0)

Geist et Geist Mono passent par l'API Fonts d'Astro : `fonts: geistFonts()` (`@hien/design-tokens/fonts`) dans `astro.config`, puis `<Fonts />` (`@hien/design-tokens/Fonts.astro`) en haut du `<head>`. Les fichiers restent dans le site (`@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, sous-ensemble latin). Résultat : préchargement, et une police de secours aux mêmes métriques (Arial, Courier New ajustées), donc plus de saut de la police système vers Geist au chargement. `--font-sans` / `--font-mono` pointent sur `--font-geist` / `--font-geist-mono`. N'importe plus `@fontsource-variable/*` en CSS.

## Footer plein écran (v1.14.0)

Le footer partagé occupe toute la hauteur du viewport (`min-height: 100svh`, la hauteur avec les barres du navigateur affichées sur iOS, stable au scroll) et centre son contenu verticalement. S'il dépasse le viewport (petit écran, téléphone en paysage, zoom), `PageShell` mesure sa hauteur (`--footer-height`) et décale son ancrage collant : il se révèle par le haut puis défile normalement, rien n'est jamais caché. Sans JavaScript, le comportement d'avant reste en place.

## Surface secondaire sombre (v1.15.0)

En mode sombre (`data-theme`), `background-muted` passe de `oklch(14.5% 0 0)` à `oklch(20.5% 0 0)`, la même valeur que dans `.theme-dark`. Les vignettes, boutons secondaires et flèches de carousel restent discrets sur le fond noir, mais se distinguent enfin. Le mode clair ne change pas.

## Surface sombre ajustée et footer en couleurs (v1.16.0)

En mode sombre, `background-muted` se pose à `oklch(17.5% 0 0)`, entre 14,5 % (invisible) et 20,5 % (trop clair). Sur une page sombre et un appareil sans survol (téléphone, tablette tactile), le `MeshBackground` sombre reste en couleurs en permanence (classe `is-mesh-colors`, posée par `mesh.ts`) : sinon le footer se confond avec la page. Le survol, le desktop et le mode clair ne changent pas.

## Footer vitré (v1.17.0, opacité 30 % fixe en v1.17.1)

La suite du titre du footer (après le « ? », par exemple « I'm here to help. ») n'est plus grise : blanc à 30 % d'opacité, avec un flou d'arrière-plan limité aux lettres (`backdrop-filter` + `-webkit-mask-clip: text`), comme un texte vitré posé sur le mesh. Elle ne change pas au survol du CTA. Sans support de `mask-clip: text`, le flou est retiré et le texte reste lisible. En mode sombre de la page, la bordure du cadre et celle du bouton passent du gris au noir. Le mode clair ne change pas.

## Footer sans lien vers le site courant (v1.20.0)

La navigation entre sites du footer ne liste plus le site où l'on se trouve, sur aucune page (avant, il n'était masqué que sur l'accueil). Le logo du header ramène déjà à l'accueil du site.

## Bump automatique des sites

À chaque fusion sur `main` (hors `showcase/`, `README.md` et `.github/`), le workflow `Bump sites` épingle les 4 sites (portfolio, playground, cv, apps) sur ce commit : `package.json` et `pnpm-lock.yaml` (sha, intégrité, version), puis pousse sur leur `main`, ce qui redéploie chaque site sur Vercel. Un build en échec laisse la prod précédente en ligne. Il se relance à la main depuis l'onglet Actions (`workflow_dispatch`). Secret requis : `SITES_TOKEN`, jeton GitHub à grain fin avec « Contents : read and write » sur les 4 dépôts. Pour tester une modif en preview avant la prod, fusionner dans une branche du DS, pas dans `main`, et épingler un site dessus à la main.
