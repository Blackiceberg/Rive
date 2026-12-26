# Menu hamburger qui se transforme + curseur contextuel

## Menu hamburger

- **Déclencheur** : clic/tape sur le bouton menu (mobile).
- **États** : fermé (trois lignes) → ouvert (`.common-button-menu.-open` : les lignes du haut et du bas se rapprochent et tournent à ±45°, la ligne du milieu disparaît en `scaleX(0)`).
- **Durée** : lignes 0.2 s avec délai 0.25 s ; rotation de l'icône 0.25 s ; ouverture : le délai passe à 0 s puis l'icône à 0.25 s.
- **Courbe** : `power2InOut` (0.66, 0, 0.34, 1).
- **Éléments concernés** : `.common-button-menu`, `.line.top`, `.line.middle`, `.line.bottom`, `.line svg`.

## Curseur contextuel

- **Déclencheur** : survol d'un élément portant `data-cursor="…"` (ex. « Play video », « Open gallery »).
- **États** : curseur par défaut → pastille/libellé qui suit le pointeur.
- **Durée** : déplacement amorti par `requestAnimationFrame` (lissage ~0.15 s).
- **Éléments concernés** : `[data-cursor]`, `[data-cursor-type]`.
- **Note** : le site gère aussi un état `.-is-headroom` global (classe sur `<html>` ou le conteneur d'application) mis à jour au défilement.
