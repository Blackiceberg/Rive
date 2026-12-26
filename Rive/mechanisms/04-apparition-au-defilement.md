# Apparition au défilement (fade, montée, masque)

- **Déclencheur** : un élément entre dans le viewport (IntersectionObserver côté site, `data-reveal` côté reconstruction).
- **États** : initial caché → classe `.-is-shown` ajoutée sur l'élément ou son parent.
- **Variantes** :
  1. **Fondu** (`.fade-in`) : `opacity: 0.001` → `0.999`. Durée 0.6 s, délai 0.1 s par défaut. Courbe `power2InOut` (0.66, 0, 0.34, 1).
  2. **Montée + fondu** (`.slide-fade-up`) : `opacity` 0 → 1 et `translateY` → 0. Opacité 0.45 s linéaire ; transformation 0.7 s avec `power2Out`. Délai par élément 0.1–0.15 s.
  3. **Masque** (`.fragment-mask-animate`) : l'image est dans un conteneur `overflow: hidden` ; le masque a `transform-origin: top` et s'ouvre comme un rideau. Les images sont révélées avec un décalage par index (`clip-path .6s power2Out`, délai `0.2s + index × 0.15s`).
  4. **Images** : fondu de l'image en 0.5 s `power2Out` après chargement (le placeholder disparaît en 0.3 s).
- **Éléments concernés** : listes d'images, titres, paragraphes, cartes « More work », citations.
- **Accessibilité** : `html.-animations-disabled` désactive toutes les transitions et affiche immédiatement.
- **Où le voir** : toutes les sections au défilement de `site-reconstruit/index.html`.
