# En-tête masqué au défilement (headroom)

- **Déclencheur** : défilement vers le bas → l'en-tête sort par le haut ; défilement vers le haut → il revient.
- **États** : repos (en-tête dans le flux, en haut de page) ; caché (classe `fixed`, sorti de l'écran) ; visible collant (`.-is-header-sticky.-is-headroom`), avec fond et hauteur réduite (`--sticky-header-height`).
- **Durée** : 0.5 s pour la sortie/entrée. Couleurs et fond : 0.3 s (délai 0.25 s sur le fond).
- **Courbe** : `cubic-bezier(0.32, 0.94, 0.6, 1)` (power2Out).
- **Éléments concernés** : `.common-header`, `.common-header__inner`, `.common-header__content`, les chapitres collants (`.work-solutions-chapter .button-container.is-sticky`) qui se décalent aussi quand l'en-tête est visible.
- **Détail** : l'en-tête est en `position: absolute` en haut de page (`z-index: 25`). Quand il devient collant, il passe en `fixed` et `transform: translateY(-110%)` le cache. Le retour se fait sans rebond.
- **Où le voir** : en-tête de `site-reconstruit/index.html`, reproduit par `script.js` (direction du défilement).
