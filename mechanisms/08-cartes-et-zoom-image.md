# Cartes « More work » et zoom d'image

- **Déclencheur** : survol d'une carte de projet ou d'une image de galerie.
- **États** :
  - repos : image à l'échelle 1, libellé de catégorie visible ;
  - survol : image `scale(1.2)`, curseur personnalisé avec un libellé (« Open gallery », « Play video ») ;
  - clic : ouverture de la galerie / de la vidéo (modale).
- **Durée** : zoom 0.4 s par défaut, 0.8 s pour les miniatures de sous-menu ; modale 0.45–0.8 s ; fermeture avec rotation du bouton croix de 90° en 0.4 s.
- **Courbe** : `cubic-bezier(0.32, 0.94, 0.6, 1)`.
- **Éléments concernés** : `.work-grid-preview`, `.work-grid-preview__info`, `.fragment-image img`, `[data-cursor]`, `.fragment-video-modal__close`, `.ui-modal__inner`.
- **Détail** : les images de galerie se révèlent par masque (`.fragment-mask-animate`). La modale utilise `clip-path: inset(0)` à l'ouverture et `inset(100% 0 0)` à la fermeture.
- **Où le voir** : section « Autres projets » (survol des cartes) et masques d'image des chapitres de la page reconstruite. La galerie et la modale d'image ont été retirées de la page reconstruite à la demande (voir fiche 06 pour la navigation des chapitres).
