# Bouton : inversion des couleurs au survol

- **Déclencheur** : survol ou focus d'un `.ui-layout-button` (ou d'un élément `-hover` qui le contient).
- **États** :
  - repos : bordure 1 px, fond transparent, texte dans la couleur du contexte ;
  - survol : fond noir, bordure noire, texte blanc (délai 0.05 s) ;
  - variante `-invert` : fond transparent, bordure et texte noirs ;
  - variante `-white` : fond blanc, texte noir ;
  - désactivé : opacité 0.5.
- **Durée** : 0.3 s.
- **Courbe** : `cubic-bezier(0.32, 0.94, 0.6, 1)` (power2Out).
- **Éléments concernés** : `.ui-layout-button`, `.ui-layout-button__label`, `.ui-layout-button__icon`, `.ui-layout-button__label span` (l'icône ou la flèche d'entrée).
- **Détail** : l'icône `__icon` a `opacity: 0` et apparaît avec 0.7 s de délai. Le bouton reste sur un rectangle à angles droits, avec un padding de 10×8 px (mobile) ou 12×9 px (desktop).
- **Où le voir** : bouton « Contact », boutons du panneau cookies, CTA de la page reconstruite.
