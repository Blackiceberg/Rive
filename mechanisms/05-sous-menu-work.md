# Sous-menu « Work » (panneau latéral)

- **Déclencheur** : clic sur « Work » dans la navigation (ouverture) ; clic sur le fond assombri, sur l'échap ou sur un lien (fermeture).
- **États** : fermé (`invisible`) → ouvert (`.-is-active` sur le conteneur parent, `role="menu"`).
- **Durée** : panneau 0.4 s ; fondu de l'overlay 0.3 s ; apparition des liens de catégorie 0.3 s avec décalage de 0.4 s ; visibilité différée de 0.6 s à la fermeture.
- **Courbe** : `power2Out` pour le panneau, `ease` pour les catégories.
- **Éléments concernés** : `.common-submenu`, `.common-submenu__overlay` (noir 50 %), `.common-submenu__content` (fond `greige-400`, moitié droite de l'écran sur desktop), `.common-submenu__category-link`, `.common-submenu__work-item__img`.
- **Détail** : le panneau glisse depuis le haut (`translateY(-100%)` → 0) ou depuis la gauche selon le point de rupture. Chaque catégorie entre avec `translateY(-50%)` → 0 et un index de décalage. Les miniatures des projets sont au format 240×240 ; au survol l'image zoome à `scale(1.2)` en 0.8 s.
- **Où le voir** : bouton « Work » de l'en-tête (menu mobile et desktop).
