# Bandeau défilant « Play video »

- **Déclencheur** : lecture automatique dès que la vidéo est visible (animation CSS infinie).
- **États** : boucle continue ; masqué si `prefers-reduced-motion` ou `html.-animations-disabled`.
- **Durée** : 4 s par boucle complète.
- **Courbe** : `linear`.
- **Éléments concernés** : `.marquee`, `@keyframes marquee` (`translateX(0)` → `translateX(-50%)`), étiquette noire en bas à gauche de la vidéo.
- **Détail** : le contenu est dupliqué pour un défilement sans coupure. L'étiquette est blanche sur fond noir, en `text-btn` (capitales 10–12 px).
- **Où le voir** : vignette vidéo du héros (mobile) et composant Rive « Badge / bandeau ».
