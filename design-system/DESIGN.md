# Direction artistique — REF / étude de cas « Dime »

Source : <https://ref.digital/work/dime/>
Méthode : lecture du HTML, du CSS inline et des feuilles `/_nuxt/entry.CM9Za0ZE.css` et `/_nuxt/image.2_iMNfL9.css` (Nuxt 3, Tailwind CSS v4, GSAP, Lenis). Croisé avec `npx designlang https://ref.digital/work/dime/ -o design-system/designlang` (sortie complète dans `design-system/designlang/`, ignorée par Git).

Captures : `design-system/references/desktop-1440.png` et `mobile-390.png` (site d'origine, Brave headless). Captures de la page reconstruite : `recon-desktop.png` et `recon-mobile.png`.

## Résumé en une phrase

Une mise en page éditoriale noir et blanc : typographie sans empattement très fine (Habitus) pour les grands titres, petites capitales à empattements (Aeonik) pour les labels, grille visible, images plein cadre, aucun rayon, aucune ombre, et des micro-interactions discrètes (crochets `[ ]` autour des liens, flèche qui apparaît, masques qui se lèvent).

## 1. Couleurs et rôles

| Token | Valeur | Rôle |
| --- | --- | --- |
| `--color-black` | `#000000` | Fond des pages projet (via `--bg-color`), texte sur fond clair |
| `--color-white` | `#FFFFFF` | Texte sur fond noir, fond des panneaux (cookies) |
| `--color-greige-100` | `#F3F1EF` | Fond neutre clair |
| `--color-greige-200` | `#E1DDD7` | Fond secondaire, séparateurs |
| `--color-greige-400` | `#C4BAB0` | Fond de page par défaut du site |
| `--color-greige-600` | `#9D958D` | Texte secondaire sur clair |
| `--color-greige-800` | `#625D58` | Texte secondaire foncé |
| `--color-kaki` | `#8A7F62` | Accent tertiaire |
| `--color-green` | `#EEFFA8` | Accent vif (surlignage) |
| `--color-error` | `#980000` | Erreur de formulaire |
| hairline | `rgba(0,0,0,.10)` | Bordure 1 px des listes et séparateurs |

Sur la page Dime : fond noir, texte blanc, séparateurs blancs à 10 % dans les sections sombres, bordures noires à 10 % dans les panneaux clairs.
La page entière change de couleur de fond par transition (`background-color .2s power2Out`) pendant la navigation.

## 2. Typographie

- **Sans (titres, corps)** : `Habitus`, poids 300 (book). Pile de secours : Arial, Helvetica, sans-serif.
- **Serif (labels, boutons, navigation)** : `Aeonik`, poids 400, toujours en majuscules. Pile de secours : Times New Roman, serif.
- **Mono** : pile système uniquement (code).

Échelle (mobile → desktop ≥ 1024 px) :

| Style | Mobile | Desktop | Interligne | Interlettrage |
| --- | --- | --- | --- | --- |
| h1 | 32 px | 56 px | 1.0 | -0.03em |
| h2 | 24 px | 32 px | 1.1 | -0.03em |
| h3 | 18 px | 24 px | 1.1 | -0.03em |
| h4 | 14 px | 18 px | 1.1 | -0.01em |
| h5 (label) | 10 px | 12 px | 1.2 | 0 |
| citation | 24 px | 56 px | 1.1 | -0.03em |
| body-1 | 14 px | 14 px | 1.3 | -0.01em |
| body-2 | 12 px | 12 px | 1.4 | -0.01em |
| bouton | 10 px | 12 px | 1.2 | 0 |
| nav | 12 px | 14 px | 1.2 | 0 |

Le `1rem` vaut 10 px : la taille racine vaut `min(100vw / 1440 * 10, 10px)` sur desktop, `100vw / 375 * 10` sur mobile. Toutes les tailles suivent donc la largeur de la fenêtre.

## 3. Grille et espacement

- Marge de grille : 16 px. Gouttière : 16 px.
- 8 colonnes sur mobile, 24 colonnes à partir de 1024 px.
- Unité de base : 1 px (`--spacing: .1rem`).
- Échelle utilisée : 4, 6, 8, 10, 14, 16, 20, 24, 30, 32, 40, 48, 64, 120 px.
- Le contenu principal commence sous l'en-tête : `--inner-header-height` = 4.44vw (desktop), 12.8vw (mobile).
- En-tête collant : 48 px max (desktop), 44 px max (mobile).

## 4. Rayons, bordures, ombres

- **Rayons** : aucun (0) sur les blocs, images et boutons. Seuls les contrôles de cookies utilisent une pilule (999 px) et un cercle (50 %).
- **Bordures** : 1 px, souvent `rgba(0,0,0,.10)` ou `currentColor`.
- **Ombres** : aucune sur les composants. Uniquement `drop-shadow(0 0 50px rgba(0,0,0,.15))` pour le panneau de consentement.

## 5. Mouvement

| Token | Valeur | Usage |
| --- | --- | --- |
| `--duration-default` | 0.15 s | transitions par défaut |
| `--duration-fast` | 0.20 s | fond, couleur |
| `--duration-quick` | 0.25 s | flèche de lien |
| `--duration-base` | 0.30 s | boutons, fondu, masques |
| `--duration-medium` | 0.35 s | transformation des boutons d'accessibilité |
| `--duration-slow` | 0.40 s | soulignement, images de sous-menu, zoom de carte |
| `--duration-slower` | 0.45 s | panneau déroulant |
| `--duration-image` | 0.50 s | apparition d'image, en-tête |
| `--duration-reveal` | 0.60 s | fondu au défilement |
| `--duration-rise` | 0.70 s | montée au défilement |
| `--duration-zoom` | 0.80 s | zoom d'image au survol |

Courbes :
- `power2Out` : `cubic-bezier(0.32, 0.94, 0.6, 1)` — courbe principale (sortie douce).
- `power2InOut` : `cubic-bezier(0.66, 0, 0.34, 1)` — allers-retours (fondu, menu).
- `ease-out` : `cubic-bezier(0, 0, 0.2, 1)`.
- `ease-in-out` : `cubic-bezier(0.4, 0, 0.2, 1)`.

Délais : 50 ms au survol des boutons, 100 ms par défaut sur les fondus, 150 ms par élément dans les listes (décalage), 400 ms avant l'entrée du sous-menu.
Bandeau défilant : `marquee 4s linear infinite`.

## 6. Composants visibles sur la page

- **En-tête** : logo texte géant en haut à gauche (SVG), menu Work / About / Services / Careers, bouton Contact encadré, bouton accessibilité. L'en-tête se cache quand on descend et revient quand on remonte.
- **Lien de navigation** : texte en capitales, crochets `[` `]` qui apparaissent au survol.
- **Bouton** : rectangle sans rayon, bordure 1 px, label en capitales, inversion noir/blanc au survol, icône qui s'affiche après un délai.
- **Titre de section** : label `h5` en capitales + carré de 6–8 px devant, puis contenu.
- **Médias** : images 16:9 ou 4:5 en pleine largeur, apparition par masque.
- **Citation** : grand texte avec retrait de 4 colonnes à gauche, source avec carré.
- **Chapitres (solutions)** : boutons collants empilés en haut, contenu associé qui défile ; images révélées par masque.
- **Carte « More work »** : image carrée, titre, zoom d'image au survol.
- **Pied de page** : liens avec crochets, bouton contact, réseaux, mentions, logos partenaires.
- **Panneau cookies** : carte blanche en bas à gauche, boutons empilés.
