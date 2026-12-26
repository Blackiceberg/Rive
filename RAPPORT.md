# Rapport — reconstruction du design de ref.digital/work/dime

Date : 26 décembre 2026
Dossier de travail : `/Users/blackiceberg/Documents/Productions/Rive`

## 1. Synthèse

- **Direction artistique extraite** dans `design-system/` : tokens JSON/CSS, `DESIGN.md`, captures bureau et mobile.
- **12 mécanismes d'interaction** documentés dans `mechanisms/`.
- **Page reconstruite** : `site-reconstruit/index.html` (HTML/CSS/JS statiques, contenus fictifs, aucun logo/texte/image du site d'origine).
- **Bibliothèque Rive** : `rive-library/` — 9 composants + 1 scène de démonstration, view models, état, animations. Build propre (0 erreur, 0 avertissement).
- **Aperçu Rive ouvert** dans une fenêtre (`rive . --artboard=Demo`).

## 2. Commandes lancées

### Étape 0 — Préparation
```bash
node --version            # v24.9.0
npx --version             # 11.6.0
rive --version            # rive 1.16.0
rive --help ; rive docs --list ; rive docs format ; rive docs data ; rive docs state-machines
rive schema <Type> --all  # avant chaque type RML utilisé
git init
mkdir -p design-system/references design-system/fetch mechanisms site-reconstruit rive-library
```
Node et la CLI Rive étaient déjà installés. Aucune installation de Rive n'a été nécessaire.

### Étape 1 — Extraction de la DA
```bash
curl -sL https://ref.digital/work/dime/ -o design-system/fetch/page.html
curl -sL https://ref.digital/_nuxt/entry.CM9Za0ZE.css -o design-system/fetch/entry.css
curl -sL https://ref.digital/_nuxt/image.2_iMNfL9.css -o design-system/fetch/image.css
curl -sL https://ref.digital/_nuxt/a2WNIMyf.js   -o design-system/fetch/app.js
# captures avec Brave en mode headless (Chrome n'étant pas installé)
npx -y designlang https://ref.digital/work/dime/ -o design-system/designlang --ignore-widgets --wait 4000
```
- Premier essai de `designlang` : échec (`No browser available`).
- `npx -y designlang install-browser` : téléchargement de Chrome Headless Shell 161 (≈103 Mo) dans le cache Playwright de l'utilisateur.
- Deuxième essai : **succès** (`design-system/designlang/`, 35 fichiers : tokens, motion, thèmes Tailwind/Shadcn, etc.). Sortie ignorée par Git (`.gitignore`).
- Les valeurs de `tokens.json` / `tokens.css` viennent des variables CSS d'origine (`:root`) et de la sortie `designlang`.

Fichiers créés : `design-system/tokens.json`, `design-system/tokens.css`, `design-system/DESIGN.md`, `design-system/fetch/*`, `design-system/references/*.png`.

### Étape 2 — Mécanismes
Analyse manuelle de `page.html`, `inline.css`, `entry.css` et `app.js` (Nuxt 3, Tailwind v4, GSAP + ScrollTrigger + SplitText, Lenis, `IntersectionObserver`).
Fiches écrites : `mechanisms/01-…` à `mechanisms/12-…` (en-tête headroom, liens crochets + flèche, bouton inversion, apparition au défilement, sous-menu Work, chapitres collants, citation à retrait, cartes + zoom, bandeau défilant, burger + curseur contextuel, panneau cookies, Lenis + transition de fond).

### Étape 3 — Page reconstruite
Fichiers : `site-reconstruit/index.html`, `style.css`, `script.js`.
- Contenu fictif : marque « Atelier Nord », étude de cas fictive, textes inventés, images remplacées par des dégradés CSS (aucune image du site d'origine).
- `style.css` importe `../design-system/tokens.css` et n'utilise que ses variables.
- Mécanismes reproduits : en-tête qui se cache/revient, liens `[ ]`, bouton qui s'inverse, sous-menu latéral, menu mobile burger, chapitres collants, apparition au défilement et masques, citation à retrait, zoom de carte, bandeau défilant, curseur contextuel libellé, panneau cookies, bascule de thème (transition de fond), modale média, respect de `prefers-reduced-motion`.
- Commande d'ouverture : `open site-reconstruit/index.html` (lancée).
- Vérifications : captures Brave headless `recon-desktop.png` et `recon-mobile.png` (rendu contrôlé visuellement).

### Étape 4 — Bibliothèque Rive
```bash
cd rive-library
rive create rive-library          # a créé rive-library/rive-library : contenu remonté d'un niveau
rive . --verify --format=json     # 0 erreur, 0 avertissement
rive inspect . --summary          # problems: []
rive . --screenshot --advance=1
rive . --artboard=Demo --screenshot=… --pointer=… --advance=…  # tests d'états
```
Fichiers : `rive-library/rive.yaml`, `components.rml`, `scene.rml`, `fonts/` (Barlow Condensed Light/Regular + Spectral Regular, licence SIL OFL, fichiers OFL inclus), `assets/card.png` (image générée localement).

**Composants créés dans `components.rml`** (un artboard chacun, états + animations + view model) :

| Artboard | View model (props liées) | États | Animations (durée, courbe) |
| --- | --- | --- | --- |
| `Titre` | `eyebrow`, `title` | repos / survol | Repos, Survol (300 ms, power2Out) |
| `Bouton` | `label` | repos / survol / pressé | inversion blanc/noir, échelle 0.96–1, point accent (300 ms / 200 ms) |
| `Lien` | `label` | repos / survol | crochets + flèche en fondu, décalage 6 px (300 ms) |
| `Carte` | `title`, `category`, `art` (image) | repos / survol / pressé | zoom image ×1,08, titre/catégorie décalés (400 ms) |
| `Menu` | `triggerLabel`, `item1..3` | fermé / survol / ouvert | panneau descend, items en cascade, marqueur rotation 90° (400 ms) |
| `Champ` | `label`, `placeholder` | repos / survol / actif | contour vert `#EEFFA8`, curseur, placeholder atténué (200 ms) |
| `Citation` | `quote`, `author` | repos / survol / pressé | décalage, carré accent rotation 45° / échelle 1.6 (400 ms) |
| `Cookies` | `title`, `body`, `accept`, `decline` | repos / survol / pressé | bouton « Tout accepter » inversé, échelle 0.97 (300 ms / 120 ms) |
| `Bandeau` | `label` | boucle | défilement ping-pong 4 s linéaire |

`scene.rml` : artboard `Demo` (1280×1160) qui assemble 12 placements imbriqués (`isStateful="true"`, `NestedStateMachine`) avec des instances de view models différentes (deux boutons, deux liens, deux cartes, textes surchargés) pour montrer la réutilisation.

**Erreurs rencontrées et corrigées**
1. IDs dupliqués entre `components.rml` et le `scene.rml` généré par `rive create` → `scene.rml` réécrit avec des IDs propres (`10:x`).
2. `Image` n'a pas de propriétés `width`/`height` → taille réglée par `scaleX`/`scaleY` (0.8 / 0.7).
3. Ordre de dessin : dans RML, le premier élément déclaré est dessiné **au-dessus**. Les fonds et bordures masquaient boutons, champs, panneau cookies, éléments de menu et texte du bandeau → éléments réordonnés (texte/avant-plan d'abord, fonds ensuite).
4. Artboards imbriqués : les animations d'état ne tournaient pas sans `NestedStateMachine` dans chaque `NestedArtboard` → ajout sur les 12 placements.
5. Avertissements `artboard-without-style` et `artboards-overlap` → `LayoutComponentStyle` + `styleId` et coordonnées `x`/`y` ajoutés à chaque artboard.
6. `designlang` sans navigateur → installation de Chrome Headless Shell.
7. Fichiers écrits par erreur dans un sous-dossier `Rive/` (chemin relatif en double) → déplacés à la racine du projet.

### Étape 5 — Éditeur Rive
- Export éditeur prévu par la CLI : `rive rive-library --rev=../rive-library/export.rive.rev` (ou `rive rive-library --rev=export.rev`).
- **Un compte Rive est requis** : `--rev` exige une session (`rive login`). La documentation précise que le `.rev` est toujours un document source non signé, mais que l'export passe par le service et échoue hors ligne.
- Rien n'a été exporté ni publié : la commande n'a pas été lancée (pas de session, et publication interdite sans accord).
- Autres options non lancées : `rive push` (envoi vers un fichier Rive), `--publish` / `--publish=web` (publication).

### Étape 6 — Ce rapport
`RAPPORT.md` écrit et commité.

## 3. Git

Un commit par étape :
```
1b1b448 Étape 1 : extraction de la direction artistique (tokens, DESIGN.md, captures)
eae0a1c Étape 2 : fiches des mécanismes d'interaction
ddaef17 Étape 3 : page web reconstruite et rangement des mécanismes
628a57e Correctif tokens à la racine et mise en page de la page reconstruite
f4c8630 Étape 4 : bibliothèque Rive (9 composants + scène de démonstration + view models)
```
(Commit final ajouté après ce rapport.)

## 4. Où ouvrir quoi

- **Page web** : `open site-reconstruit/index.html` (ou double-clic sur le fichier).
- **Fichier Rive compilé** : produit dans `rive-library/build/rive-library.riv` par `rive rive-library --publish` (commande non lancée, elle demande une session). La source éditable est `rive-library/components.rml` + `rive-library/scene.rml`.
- **Relancer l'aperçu Rive** : `cd rive-library && rive . --artboard=Demo` (fenêtre qui se reconstruit à chaque sauvegarde). Sans `--artboard`, l'aperçu s'ouvre sur le premier artboard (`Titre`).
- **Captures de référence** : `design-system/references/` (`desktop-1440.png`, `mobile-390.png`, `recon-desktop.png`, `recon-mobile.png`, `rive-demo.png`, `rive-demo-hover-bouton.png`, `rive-demo-menu-ouvert.png`).
- **Serveur local déjà lancé au début de la session** : `rive . --serve` dans `myproject` (port 9640) tourne toujours en arrière-plan ; il est indépendant de ce travail.

## 5. Points non vérifiés / limites

- Les polices propriétaires Habitus et Aeonik ne sont pas copiées ; la page web utilise les piles de secours (Arial/Times) et la bibliothèque Rive utilise Barlow Condensed et Spectral (OFL).
- `designlang` a tourné sur la page réelle (thème sombre) ; ses tokens ont été recoupés avec les variables CSS du site.
- Les captures « mobile » de la page reconstruite ont été prises via un cadre de 390 px (Brave headless impose une largeur de fenêtre minimale supérieure à 390 px).
- Aucun test sur appareil réel ni publication en ligne n'a été fait.
