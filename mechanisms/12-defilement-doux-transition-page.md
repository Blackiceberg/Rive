# Défilement doux et transition de fond de page

## Défilement doux (Lenis)

- **Déclencheur** : molette, trackpad, tactile.
- **États** : défilement amorti ; classes `lenis-stopped` / `.-no-scroll` quand une modale est ouverte (défilement bloqué, `overflow: hidden`).
- **Durée** : lissage continu par frame (`requestAnimationFrame`), pas de durée fixe.
- **Éléments concernés** : `html`, `body`, `.app`, `[data-lenis]` (attribut de conteneur), overlays de modale.

## Transition de couleur de fond

- **Déclencheur** : navigation entre pages ou changement de section.
- **États** : la variable `--bg-color` change sur le conteneur de page ; `body` a `background-color: var(--page-bg-color, var(--color-greige-400))`.
- **Durée** : 0.2 s.
- **Courbe** : `power2Out`.
- **Éléments concernés** : `body`, `.page-work-slug`, `.bg-color`.
- **Où le voir** : bouton « Basculer le thème » dans la page reconstruite (passe du noir au greige et inversement).

## Scripts et bibliothèques repérés

- Nuxt 3 (SSR + hydration), Tailwind CSS v4 (utilitaires + variables `@theme`), GSAP + ScrollTrigger, SplitText (titres animés lettre par lettre sur certaines pages), Lenis (défilement doux).
- Les fichiers sources analysés sont dans `design-system/fetch/` (`page.html`, `entry.css`, `image.css`, `inline.css`, `app.js`).
