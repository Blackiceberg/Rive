# Chapitres collants et cliquables (solutions)

- **Déclencheur** : défilement de la section « Travaux » ; clic sur un titre de chapitre.
- **États (bureau)**
  - titres empilés et collants en haut à gauche (`position: sticky`, décalage `--i × 36 px` sous l'en-tête) ;
  - titre du chapitre courant en accent vert (`aria-current="true"`) ;
  - texte du chapitre courant collant sous sa pile de titres, en face du visuel ;
  - visuels qui défilent à droite ; masque rideau à l'apparition.
  - clic sur un titre : défilement doux vers le contenu du chapitre (`scroll-margin-top` = en-tête + pile de titres).
- **États (mobile)** : accordéon, un seul chapitre ouvert à la fois ; `aria-expanded` et `hidden` sur le panneau ; icône + / −.
- **Durée** : défilement doux natif (désactivé si `prefers-reduced-motion`) ; couleur des titres 0.3 s ; icône 0.3 s.
- **Courbe** : `cubic-bezier(0.32, 0.94, 0.6, 1)` (power2Out).
- **Éléments concernés** : `.solutions`, `.chapter` (`display: contents` sur bureau), `.chapter__bar`, `.chapter__btn`, `.chapter__content`, `.chapter__text`, `.chapter__media`, `.mask-animate`.
- **Dans la REF** : `.work-solutions` (colonne flex), `.work-solutions-chapter` (`display: contents`), `.button-container` sticky (`top: calc(var(--grid-margin) + var(--button-height) * var(--index))`), classes `is-sticky` / `is-fixed` pilotées au défilement. Le prototype moindze (`case-chapters`) ajoute le clic : sur bureau, le clic fait défiler vers le texte du chapitre ; sur mobile, accordéon.
- **Où le voir** : section « Travaux » de `site-reconstruit/index.html`, reproduite par `script.js` (pile de titres cliquables sur bureau, accordéon sur mobile).
