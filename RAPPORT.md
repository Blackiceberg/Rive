# Rapport — reconstruction du design de ref.digital/work/dime

Date : 26 décembre 2026
Dossier de travail : `/Users/blackiceberg/Documents/Productions/Rive`

## 1. Synthèse

- **Direction artistique extraite** dans `design-system/` : tokens JSON/CSS, `DESIGN.md`, captures bureau et mobile.
- **12 mécanismes d'interaction** documentés dans `mechanisms/`.
- **Page reconstruite** : `site-reconstruit/index.html` (HTML/CSS/JS statiques, contenus fictifs, aucun logo/texte/image du site d'origine).
  - 5 chapitres numérotés 01 à 05 : deux publics, parcours d'usage, sorties limitées, culture et commerce, passage à l'échelle.
  - 4 indicateurs de résultats, 1 citation, rôle en 3 colonnes (6 lignes chacune), bloc de contact fictif avec bouton « Copié ! », 3 autres projets (codes VT-2049, TF-112, R9-031). « Maison Kora » reste le client de l'étude de cas et ne figure plus dans « Autres projets ».
  - 1 vidéo d'en-tête, 4 visuels d'en-tête, 10 visuels dans les chapitres 01 à 05, 3 vignettes de projets, galerie de 6 images avec lightbox clavier.
  - 15 photos WebP (< 300 Ko) + 1 vidéo MP4 ; crédits dans `site-reconstruit/CREDITS.md`.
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
- Vérifié en CDP : sans JS, classe `html` vide, 21/21 blocs `[data-reveal]` visibles, 10/10 masques visibles ; mouvement réduit : opacité 1, vidéo en pause, `scroll-behavior: auto`.

### Étape 4 — Ancrage
- IDs présents : `accueil`, `studio`, `citation`, `travaux`, `chapitre-01` à `chapitre-05`, `methodes`, `galerie`, `projets`, `contact`, plus `contenu` (main). 34 IDs, aucun doublon.
- Liens valides : menu (bouton Travaux + sous-menu, Studio, Méthodes, Contact), logo, menu mobile, pied de page, « Voir les travaux », « Tout voir » → tous pointent vers un ID existant.
- `scroll-behavior: smooth` ; `scroll-margin-top: var(--sticky-header-height)` (48 px mesurés à 1440 px) ; scrollspy sur les entrées du menu avec `aria-current="true"` ; hash mis à jour par `history.pushState` (clic) et `history.replaceState` (scrollspy) ; menu mobile et sous-menu fermés au clic.
- Script de test : `node site-reconstruit/test-anchors.mjs`.

### Étape 5 — Médias libres de droits
- 15 photos Pexels (montagne, randonnée, atelier, cuir, équipement), converties en WebP dans Brave headless (largeur max 1200 px). Poids : 26 946 à 201 684 octets, toutes < 300 Ko.
- 1 vidéo Mixkit (panorama des Alpes, 360p) : `assets/hero.mp4` (1 088 565 octets), `autoplay muted loop playsinline poster="assets/38295124.webp"`, bouton pause/lecture.
- `width`/`height` sur toutes les images, `loading="lazy"` sauf l'affiche de la vidéo, `alt` descriptifs en français ; détails et licences dans `site-reconstruit/CREDITS.md`.
- Galerie de 6 images : `dialog` natif, navigation clavier (flèches gauche/droite, boucle), fermeture par Échap, bouton Fermer et clic sur le fond ; focus rendu au déclencheur.
- Vérifié en CDP : ouverture, compteur `1 / 6` → `2 / 6` → `1 / 6` → retour `6 / 6`, fermeture OK.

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

## 3. Résultats des tests

### Ancres — `node site-reconstruit/test-anchors.mjs`
Cibles : **25** | OK : **25** | KO : **0** | IDs en double : aucun.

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
OK  #galerie   « Galerie » (menu mobile)
OK  #contact   « Contact » (menu mobile)
OK  #travaux   « Voir les travaux » (intro)
OK  #galerie   « Tout voir » (Autres projets)
OK  #travaux   « Travaux » (pied de page)
OK  #studio    « Studio » (pied de page)
OK  #methodes  « Méthodes » (pied de page)
OK  #galerie   « Galerie » (pied de page)
OK  #contact   « Contact » (pied de page)
```

### Comportements (Brave headless via CDP)
- Bouton copier (vrai clic) : libellé « Copié ! », classe `is-copied`, toast « Adresse e-mail copiée », retour à « Copier l'e-mail » après 2 s.
- Clic sur « Méthodes » (défilement fluide) : hash final `#methodes`, `aria-current="true"` sur le lien, section à 48 px sous le haut.
- Scrollspy : `studio` → `#studio` / studio ; `travaux` → `#travaux` / travaux ; `methodes` → `#methodes` / methodes ; `contact` → `#contact` / contact. (Galerie et projets ne sont pas des entrées de menu : le scrollspy met en évidence la dernière entrée traversée, puis `contact` en bas de page.)
- Menu mobile : ouverture par le burger (`aria-expanded="true"`), clic sur un lien → fermé (`aria-expanded="false"`), hash mis à jour.
- Largeur mobile : 390 px, aucun débordement horizontal (`scrollWidth` = 390).
- Lightbox : voir étape 5.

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
bca2c73 Étape 6 : rapport final (première version)
2300952 Étapes 2 à 5 : structure complète (5 chapitres, contact, 3 projets), ancres, médias libres et affichage sans JS
94fce13 Étape 6 : composants Rive lecteur vidéo, bouton copier et sommaire actif
```
Commits antérieurs : `1b1b448` (étape 1), `eae0a1c` (étape 2), `ddaef17` (étape 3), `628a57e` (tokens), `f4c8630` (étape 4). Commit final de ce rapport ajouté après.

## 6. Où ouvrir quoi

- **Page web** : `open site-reconstruit/index.html`.
- **Crédits médias** : `site-reconstruit/CREDITS.md`.
- **Captures** : `design-system/references/` — `desktop-1440.png`, `mobile-390.png` (référence), `recon-desktop.png`, `recon-mobile.png` (page finale), `rive-demo.png`, `rive-demo-hover-bouton.png`, `rive-demo-menu-ouvert.png` (anciens composants), `rive-demo-composants.png`, `rive-demo-interactions.png`, `rive-demo-copie.png` (nouveaux composants).
- **Rive** : source `rive-library/components.rml` + `rive-library/scene.rml` ; polices ouvertes `rive-library/fonts/` (Barlow Condensed, Spectral, SIL OFL). Le `.riv` signé nécessite `rive login` et n'a pas été publié.
- **Serveur local du premier projet** : `rive . --serve` dans `myproject` (port 9640), lancé au début de la session et toujours actif.

## 7. Limites et points non vérifiés

- Les polices propriétaires Habitus et Aeonik ne sont pas copiées ; la page web utilise Arial/Times (déjà en place), la bibliothèque Rive utilise Barlow Condensed et Spectral (OFL).
- La vidéo d'en-tête est en 360p (fichier 360p Mixkit, 1,09 Mo) pour limiter le poids ; `ffmpeg` n'était pas installé, aucune compression supplémentaire n'a été faite.
- Les tests de la page ont été faits dans Brave headless (bureau 1440, mobile 390 via émulation) et via CDP ; aucun test sur appareil réel ni publication en ligne.
- La lightbox n'a pas été testée au lecteur d'écran ; le focus revient au déclencheur à la fermeture.
- Le panneau cookies se réaffiche à chaque chargement (pas de persistance, volontaire pour la démo).
- Les composants Rive à états ont été vérifiés par captures headless ; aucun essai dans l'application Rive publiée.
