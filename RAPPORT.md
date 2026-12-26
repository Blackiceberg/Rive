# Rapport — reconstruction du design de ref.digital/work/dime

Date : 26 décembre 2026
Dossier de travail : `/Users/blackiceberg/Documents/Productions/Rive`

## 1. Synthèse

- **Direction artistique extraite** dans `design-system/` : tokens JSON/CSS, `DESIGN.md`, captures bureau et mobile.
- **12 mécanismes d'interaction** documentés dans `mechanisms/`.
- **Portfolio reconstruit** : `site-reconstruit/` (HTML/CSS/JS statiques, DA de la REF, contenu réel de Quénédie Moindzé repris de `portfolio-2026/`). Les contenus fictifs « Atelier Nord » des étapes 2 à 7 ont été remplacés à l'étape 8.
  - `index.html` — page d'accueil : héros façon Diego Gomes (cadre HUD, portrait en silhouette à plat, nom géant en différentiel, timecode, badge « 10 ans d'expériences »), bandeau défilant, travaux (6 projets réels, 3 études de cas détaillées), profil, compétences, méthode (7 étapes), parcours (CV interactif : 10 expériences, filet vert qui se remplit au défilement, formation, engagement, passions), contact réel (e-mail, téléphone, localisation, LinkedIn, GitHub, CV PDF).
  - `work/les-petits-billets.html` (4 chapitres), `work/wildescape.html` (4 chapitres), `work/vendome-paris.html` (3 chapitres) : études de cas réelles au format REF (mandat, résultats factuels, citation de la designer, chapitres collants cliquables sur bureau / accordéon sur mobile, rôle en 3 colonnes, 5 autres projets).
  - Aucun chiffre d'impact ni citation client inventés : les résultats sont des faits documentés dans `portfolio-2026/src/data.mjs`.
  - Médias réels des projets (13 WebP + 6 vidéos) et portrait WebP ; crédits dans `site-reconstruit/CREDITS.md` (les photos Pexels et la vidéo Mixkit ont été retirées).
- **Bibliothèque Rive** : `rive-library/` — **12 composants** + 1 scène de démonstration, 12 view models, états et animations. Compilation : 0 erreur, 0 avertissement.
- **Aperçu Rive** relancé dans une fenêtre (`rive . --artboard=Demo`).

## 2. Détail des étapes

### Étape 0 — Préparation
Node v24.9.0, npm 11.6.0, Rive CLI 1.16.0 déjà installés. Dépôt Git initialisé. Dossiers `design-system/`, `mechanisms/`, `site-reconstruit/`, `rive-library/` créés.

### Étape 1 — Extraction de la DA
HTML/CSS/JS de la référence récupérés dans `design-system/fetch/`. `designlang` lancé après installation de Chrome Headless Shell (`npx -y designlang install-browser`, ≈ 103 Mo, sortie ignorée par Git). Résultat : `design-system/tokens.json`, `tokens.css`, `DESIGN.md`. Captures de référence : `desktop-1440.png`, `mobile-390.png` (Brave headless ; mobile via cadre 390 px).

### Étape 2 — Structure et mécanismes
- Fiches `mechanisms/01-…` à `12-…` : déclencheur, états, durée, courbe, éléments. Les parties invisibles (JS minifié Nuxt/GSAP) sont signalées comme telles dans les fiches.
- Page : 5 chapitres 01–05, 4 indicateurs, citation, rôle 3 × 6 lignes, contact fictif (Atelier Nord, 14 rue des Cimes, 69000 Lyon, `bonjour@atelier-nord.example`), 3 projets avec codes. Doublon « Maison Kora » retiré de « Autres projets ».

### Étape 3 — Affichage
- Tout le contenu est visible par défaut. Les états masqués ne s'appliquent que sous `html.js` (classe ajoutée par un script en tête de page).
- Repli de sécurité : à 1,5 s, un minuteur ajoute `.is-shown` à tous les éléments `[data-reveal]` et `.mask-animate` (dans le script en tête et dans `script.js`).
- `prefers-reduced-motion: reduce` : révélations immédiates, défilement `auto`, durées d'animation réduites, vidéo mise en pause.
- Vérifié en CDP : sans JS, classe `html` vide, 15/15 blocs `[data-reveal]` visibles, 10/10 masques visibles ; mouvement réduit : opacité 1, vidéo en pause, `scroll-behavior: auto`.

### Étape 4 — Ancrage
- IDs présents : `accueil`, `studio`, `citation`, `travaux`, `chapitre-01` à `chapitre-05` (avec `chapter-btn-01` à `05` et `chapter-panel-01` à `05`), `methodes`, `projets`, `contact`, plus `contenu` (main). 36 IDs, aucun doublon.
- Liens valides : menu (bouton Travaux + sous-menu, Studio, Méthodes, Contact), logo, menu mobile, pied de page, « Voir les travaux », « Tout voir » (→ `#travaux`) : tous pointent vers un ID existant.
- `scroll-behavior: smooth` ; `scroll-margin-top: var(--sticky-header-height)` (48 px mesurés à 1440 px) ; scrollspy sur les entrées du menu avec `aria-current="true"` ; hash mis à jour par `history.pushState` (clic) et `history.replaceState` (scrollspy) ; menu mobile et sous-menu fermés au clic.
- Script de test : `node site-reconstruit/test-anchors.mjs`.

### Étape 5 — Médias libres de droits
- 12 photos Pexels (montagne, randonnée, atelier, cuir), converties en WebP dans Brave headless (largeur max 1200 px). Poids : 26 946 à 201 684 octets, toutes < 300 Ko. Trois photos retirées à l'étape 7 (`1366919.webp`, `29942124.webp`, `20200174.webp`), qui ne servaient que dans le bandeau sous la vidéo et la galerie supprimés.
- 1 vidéo Mixkit (panorama des Alpes, 360p) : `assets/hero.mp4` (1 088 565 octets), `autoplay muted loop playsinline poster="assets/38295124.webp"`, bouton pause/lecture.
- `width`/`height` sur toutes les images, `loading="lazy"` sauf l'affiche de la vidéo, `alt` descriptifs en français ; détails et licences dans `site-reconstruit/CREDITS.md`.

### Étape 6 — Vérification et bibliothèque Rive
- `rive . --verify --format=json` : 0 erreur, 0 avertissement (`success: true`).
- `rive inspect . --summary` : `problems: []`, 13 artboards, 12 view models.

**Composants ajoutés dans `components.rml`**

| Artboard (ID) | View model (props) | États | Animations (durée, courbe) |
| --- | --- | --- | --- |
| `LecteurVideo` (`11:2`) | `title`, `playLabel`, `pauseLabel`, `playing` | repos / lecture (clic sur la vidéo → lecture, clic sur « Arrêter » → repos) | barre de progression `scaleX` 0 → 1 en boucle (4 s, linéaire), « Lire » masqué en lecture, « Arrêter » affiché (200 ms) |
| `BoutonCopier` (`12:2`) | `label`, `copiedLabel`, `hovered`, `pressed`, `copied` | repos / survol / pressé / copié | inversion blanc/noir, fond accent `#EEFFA8` et libellé « Copié ! » en état copié, échelle 0,96–1 (300 ms, power2Out) |
| `SommaireActif` (`13:2`) | `item1..4`, `active1..4` | Actif01, Actif02, Actif03, Actif04 | marqueur déplacé sur l'entrée active, opacité 1 / 0,45 des entrées (300 ms, power2Out) |

- `scene.rml` : artboard `Demo` agrandi (1280 × 1520), 15 placements imbriqués avec instances de view models propres ; le sommaire est réglé sur « 02 Travaux ».
- Essais headless : clic sur le lecteur → état lecture (barre verte partielle, « Lire » masqué, « Arrêter » visible) ; clic sur le bouton → fond vert « Copié ! » ; captures `rive-demo-composants.png`, `rive-demo-interactions.png`, `rive-demo-copie.png`.
- Captures de la page refaites : `recon-desktop.png` (1440 × 10708) et `recon-mobile.png` (390 × 8531), sans panneau cookies, remplacent les versions précédentes.

### Étape 7 — Navigation des chapitres, suppression du bandeau et de la galerie
- Demande : reprendre la navigation des chapitres de la REF (titres collants en haut à gauche, cliquables, texte suivant le visuel), en s'inspirant du prototype `moindze.com/work/les-petits-billets.html` pour l'usage, en gardant la DA d'origine ; supprimer les 4 visuels sous la vidéo d'en-tête et la galerie/lightbox du bas de page.
- Retirés : `.hero__strip` (4 images), section `#galerie` (6 images) et `dialog#lightbox`, liens « Galerie » (menu mobile, pied de page) ; « Tout voir » pointe vers `#travaux` ; CSS `.hero__strip*`, `.gallery*`, `.lightbox*` et JS de la lightbox supprimés.
- Chapitres : `article.chapter[data-chapter]` avec `--i` (0 à 4) ; `.chapter__bar` contient un `h2 > button.chapter__btn` (numéro, titre, icône + / −, `aria-controls="chapter-panel-0N"`, `aria-expanded`) ; `.chapter__content#chapter-panel-0N[role="region"]` contient le texte et les visuels.
  - Bureau (≥ 1024 px) : `.chapter` en `display: contents` ; dans `.solutions` en colonne flex, chaque `.chapter__bar` est `position: sticky` à `calc(var(--sticky-header-height) + var(--i) * 36px)` (soit 48 à 192 px à 1440 px), largeur = colonne texte (8/24) ; le titre actif passe en vert `#EEFFA8` avec `aria-current="true"` ; le texte du chapitre est `position: sticky` à `calc(var(--sticky-header-height) + (var(--i) + 1) * 36px + 16px)` ; grille 8/16 texte / visuel ; clic sur un titre → `scrollIntoView` vers le panneau (`scroll-margin-top` = en-tête + pile + 16 px).
  - Mobile (< 1024 px) : accordéon, un seul chapitre ouvert ; panneaux fermés en `hidden`, `aria-expanded`, icône + (fermé) / − (ouvert) ; reprise de l'état via `matchMedia('(min-width: 1024px)')` au redimensionnement.
  - Sans JS : les 5 panneaux restent visibles (l'attribut `hidden` n'est posé que par le script).
  - Chapitre actif sur bureau : dernier panneau dont le haut passe sous la pile de titres, recalculé au défilement.
- Fiches `mechanisms/06-chapitres-collants-solutions.md` et `08-cartes-et-zoom-image.md` mises à jour ; `CREDITS.md` ramené à 12 photos.
- Captures de la page refaites : `recon-desktop.png` (1440 × 9498) et `recon-mobile.png` (390 × 5703), sans panneau cookies.

### Étape 8 — Portfolio réel : accueil façon Diego Gomes + études de cas
- Demande : utiliser les vrais cas d'étude de `portfolio-2026/` (contenu et visuels) dans `site-reconstruit/`, en gardant le ton et la ligne éditoriale de la REF, en français. Choix validés avec l'utilisatrice : Les Petits Billets en cas principal, les 5 autres dans « Autres projets » ; aucun chiffre ni citation inventés ; vrais visuels.
- Page d'accueil : wording et sections repris de moindze.com/index.html (accroche, lead, CTA « Voir les projets » et « Télécharger le CV UI Designer », titres « Des marques, des interfaces, des histoires. », « De l'idée à la livraison, sans angle mort. », « De la découverte à la recette. », parcours avec formation, engagement, passions, contact « Travaillons ensemble. »).
  - Héros inspiré de diegogomes.nl et heynesh.com : cadre à marques « + », étiquettes `/ UI DESIGN [DIRECTION ARTISTIQUE] / INTÉGRATION FRONT-END`, portrait découpé teinté en une silhouette à plat par CSS (`filter: brightness(0) invert(0.9) sepia(0.18)`), nom géant en `mix-blend-mode: difference`, badge « 10 ans d'expériences », onglet vertical « Portfolio 2026 », barre HUD (timecode animé en JS, index, coordonnées, statut CDI). Aucune nouvelle retouche de la photo.
  - « 10 ans d'expériences » remplace « 17 ans de pratique » en haut et dans le parcours ; titre du parcours : « Dix ans d'expériences. ».
  - Parcours = CV interactif en ligne : filet vert (`#tl-fill`) qui se remplit au défilement (JS), 10 expériences, formation (5 entrées), engagement, passions, lien CV PDF.
- Études de cas `work/les-petits-billets.html`, `work/wildescape.html`, `work/vendome-paris.html` : héros (vidéo ou image réelle), mandat, résultats factuels (mot-clé + fait), citation tirée des textes réels de Quénédie Moindzé (pas de citation client inventée), chapitres (titres et textes au ton REF, faits repris de `portfolio-2026`), rôle (livrables, outils, rôle), 5 autres projets (Raven, La Relève, HD Rénovation pointent vers les pages réelles de `portfolio-2026/work/`).
- Chrome commun : en-tête `QUÉNÉDIE MOINDZÉ`, nav 6 entrées (Travaux avec sous-menu, Profil, Compétences, Méthode, Parcours, Contact), menu mobile, bascule de thème, panneau cookies de démonstration, curseur contextuel, toast, bouton copier e-mail ; `script.js` rendu tolérant aux éléments absents et ajoute timecode HUD + filet du parcours + lecture des vidéos de chapitre quand elles sont visibles.
- Assets : `portrait-cutout.webp` (914 × 1000, 127 Ko, transparence conservée, converti depuis `portfolio-2026/assets/img/portrait-professional-2026-natural-cutout.png`), 13 WebP de projets, 6 vidéos ; 12 photos Pexels + `hero.mp4` supprimées ; `CREDITS.md` réécrit.
- `test-anchors.mjs` étendu aux 4 pages : ancres, liens locaux (fichier + ancre), feuilles de style, scripts et médias.
- Captures refaites : `recon-desktop.png` (accueil, 1440 × 6617), `recon-mobile.png` (accueil, 390 × 9895), `recon-case-desktop.png` (Les Petits Billets, 1440 × 6483), `recon-case-mobile.png` (390 × 5663).

## 3. Résultats des tests

### Ancres — `node site-reconstruit/test-anchors.mjs`
Cibles : **23** | OK : **23** | KO : **0** | 36 IDs, aucun doublon.

```
OK  #contenu   « Aller au contenu »
OK  #accueil   « ATELIER NORD »
OK  #studio    « [ Studio ] »
OK  #methodes  « [ Méthodes ] »
OK  #contact   « [ Contact ] »
OK  #contact   « Contact » (en-tête)
OK  #travaux   « Site vitrine 04 », « Application mobile 02 », « Commerce en ligne 06 », « Expérience en salle 01 » (sous-menu)
OK  #projets   « Volt Atelier », « Terre & Fil », « Refuge 9 » (sous-menu)
OK  #studio    « Studio » (menu mobile)
OK  #travaux   « Travaux » (menu mobile)
OK  #methodes  « Méthodes » (menu mobile)
OK  #contact   « Contact » (menu mobile)
OK  #travaux   « Voir les travaux » (intro)
OK  #travaux   « Tout voir » (Autres projets)
OK  #travaux   « Travaux » (pied de page)
OK  #studio    « Studio » (pied de page)
OK  #methodes  « Méthodes » (pied de page)
OK  #contact   « Contact » (pied de page)
```

### Comportements (Brave headless via CDP)
- Chapitres, bureau 1440 px : à l'ouverture, 5 panneaux visibles, `aria-expanded="true"`, barres `position: sticky`, titre 01 actif. Chapitre 01 : barre 01 à 48 px, texte collant à 100 px (= 48 + 1×36 + 16), visuel dans la colonne de droite (à partir de 496 px). Chapitre 02 : barres 01 et 02 empilées à 48 et 84 px, titre 02 actif avec `aria-current="true"`, texte 02 à 136 px (= 48 + 2×36 + 16). Clic sur le titre 04 : panneau 04 à 208 px (= 48 + 4×36 + 16), chapitre 04 actif, hash inchangé (`#travaux`).
- Chapitres, mobile 390 px : à l'ouverture, seul le chapitre 01 est ouvert (`aria-expanded="true"`, les 4 autres `false` et `hidden`) ; clic sur 02 → 02 ouvert, 01 fermé ; clic sur 01 → 01 ouvert, 02 fermé.
- Chapitres, sans JS : 5/5 panneaux visibles.
- Chapitres, mouvement réduit : clic sur le titre 02 → panneau 02 à 136 px sans animation, titre 02 actif.
- Thème clair : titre actif en noir sur fond grèige.
- Bouton copier (vrai clic) : libellé « Copié ! », classe `is-copied`, toast « Adresse e-mail copiée », retour à « Copier l'e-mail » après 2 s.
- Clic sur « Méthodes » (défilement fluide) : hash final `#methodes`, `aria-current="true"` sur le lien, section à 48 px sous le haut.
- Scrollspy : `studio` → `#studio` / studio ; `travaux` → `#travaux` / travaux ; `methodes` → `#methodes` / methodes ; `contact` → `#contact` / contact. (« Projets » n'est pas une entrée de menu : le scrollspy met en évidence la dernière entrée traversée, puis `contact` en bas de page.)
- Menu mobile : ouverture par le burger (`aria-expanded="true"`), clic sur un lien → fermé (`aria-expanded="false"`), hash mis à jour.
- Largeur mobile : 390 px, aucun débordement horizontal (`scrollWidth` = 390).
- Ressources : 16/16 images chargées (aucune cassée après défilement complet), vidéo prête, 0 erreur console.

### Portfolio réel — `node site-reconstruit/test-anchors.mjs` et Brave headless (CDP)
- `test-anchors.mjs` : 4 pages, 215 liens/ressources vérifiés, 0 KO (ancres, fichiers, ids en double).
- Accueil, 1440 px : 6 entrées de nav, sections `accueil`, `travaux`, `profil`, `services`, `methode`, `parcours`, `contact` ; portrait 914 × 1000 chargé ; timecode HUD actif (`00:00:03:02`) ; 7 étapes de méthode ; 10 lignes de parcours ; filet du parcours `scaleY(0.281)` au niveau de la section ; clic sur « Compétences » → hash `#services`, section à 48 px, `aria-current="true"` ; aucune image cassée ; 0 erreur console ; pas de débordement horizontal.
- Accueil, 390 px : pas de débordement (`scrollWidth` 390), badge « 10 ANS D'EXPÉRIENCES », hauteur 9895 px, aucune image cassée, 0 erreur.
- Les Petits Billets, 1440 px : 4 chapitres, chapitre 01 actif, vidéo d'en-tête prête (1280 px) ; clic sur chapitre 03 → panneau 03 à 172 px, titre 03 actif, barres à 48 / 84 / 135 px ; aucune image cassée ; 0 erreur. Mobile 390 px : accordéon (01 ouvert, clic 02 → 02 ouvert, 3 panneaux masqués), pas de débordement.
- WildEscape, 1440 px : 4 chapitres, clic 03 OK (panneau à 172 px), 0 erreur ; mobile 390 px : accordéon OK. Vendome Paris, 1440 px : 3 chapitres, vidéo d'en-tête prête (1920 px), clic 03 OK ; mobile 390 px : accordéon OK.
- Vidéos de chapitre : lecture en boucle muette, chargées et mises en pause selon leur visibilité ; mises en pause en `prefers-reduced-motion`.

## 4. Commandes utiles

```bash
# ouvrir la page
open site-reconstruit/index.html

# test des ancres
node site-reconstruit/test-anchors.mjs

# vérifier et inspecter la bibliothèque Rive
cd rive-library
rive . --verify --format=json
rive inspect . --summary

# aperçu Rive de la démonstration
rive . --artboard=Demo
```

## 5. Git

```
ebf56ad Étape 8 : portfolio réel — accueil façon Diego Gomes (héros, parcours et CV interactif) et études de cas Les Petits Billets, WildEscape, Vendome Paris
e67e950 Étape 7 : navigation des chapitres cliquables (titres empilés, texte collant, accordéon mobile), suppression du bandeau sous la vidéo et de la galerie
c4aee15 Rapport : correction d'une coquille
77f2e40 Rapport final mis à jour : structure, ancres, médias et nouveaux composants Rive
94fce13 Étape 6 : composants Rive lecteur vidéo, bouton copier et sommaire actif
```
Commits antérieurs : `1b1b448` (étape 1), `eae0a1c` (étape 2), `ddaef17` (étape 3), `628a57e` (tokens), `f4c8630` (étape 4), `bca2c73` (rapport final), `2300952` (étapes 2 à 5). Commit de ce rapport ajouté après.

## 6. Où ouvrir quoi

- **Page web** : `open site-reconstruit/index.html`.
- **Crédits médias** : `site-reconstruit/CREDITS.md`.
- **Captures** : `design-system/references/` — `desktop-1440.png`, `mobile-390.png` (référence), `recon-desktop.png`, `recon-mobile.png` (accueil), `recon-case-desktop.png`, `recon-case-mobile.png` (étude Les Petits Billets), `rive-demo.png`, `rive-demo-hover-bouton.png`, `rive-demo-menu-ouvert.png` (anciens composants), `rive-demo-composants.png`, `rive-demo-interactions.png`, `rive-demo-copie.png` (nouveaux composants).
- **Rive** : source `rive-library/components.rml` + `rive-library/scene.rml` ; polices ouvertes `rive-library/fonts/` (Barlow Condensed, Spectral, SIL OFL). Le `.riv` signé nécessite `rive login` et n'a pas été publié.
- **Serveur local du premier projet** : `rive . --serve` dans `myproject` (port 9640), lancé au début de la session et toujours actif.

## 7. Limites et points non vérifiés

- Les polices propriétaires Habitus et Aeonik ne sont pas copiées ; la page web utilise Arial/Times (déjà en place), la bibliothèque Rive utilise Barlow Condensed et Spectral (OFL).
- La vidéo d'en-tête est en 360p (fichier 360p Mixkit, 1,09 Mo) pour limiter le poids ; `ffmpeg` n'était pas installé, aucune compression supplémentaire n'a été faite.
- Les tests de la page ont été faits dans Brave headless (bureau 1440, mobile 390 via émulation) et via CDP ; aucun test sur appareil réel ni publication en ligne.
- Navigation des chapitres vérifiée en headless à 1440 px et 390 px ; les largeurs intermédiaires autour du seuil de 1024 px n'ont pas été essayées une par une. La pile de titres laisse la bande de 48 px de l'en-tête en haut quand celui-ci se masque au défilement vers le bas.
- Le panneau cookies se réaffiche à chaque chargement (pas de persistance, volontaire pour la démo).
- Étape 8 : les vidéos sont les fichiers d'origine du portfolio réel (`neopse-00.mp4` 10,7 Mo, `neopse-01.mp4` 13,2 Mo, `vendome-00.mp4` 9,7 Mo), non recompressés (`ffmpeg` absent) ; les 3 pages d'étude pointent vers `portfolio-2026/work/*.html` pour Raven, La Relève et HD Rénovation (DA différente) car ces études n'ont pas encore de page au format REF.
- Étape 8 : le thème clair du héros d'accueil et les largeurs intermédiaires autour de 1024 px n'ont pas été vérifiés un par un ; aucun test sur appareil réel.
- Les composants Rive à états ont été vérifiés par captures headless ; aucun essai dans l'application Rive publiée.
