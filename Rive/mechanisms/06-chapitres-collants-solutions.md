# Chapitres collants (solutions)

- **Déclencheur** : défilement de la section « Serving a dual audience ».
- **États** :
  - bouton de chapitre `is-sticky` : reste en haut de l'écran pendant son contenu ;
  - bouton `is-fixed` : les chapitres déjà passés s'empilent en haut ;
  - bouton actif : fond noir, texte blanc ;
  - contenu : texte à gauche, images qui se révèlent à droite.
- **Durée** : transformation 0.4 s `power2Out` ; fond du bouton actif instantané (0 s), délai 0.6 s sur la couleur ; chapitre 0.6 s.
- **Courbe** : `cubic-bezier(0.32, 0.94, 0.6, 1)`.
- **Éléments concernés** : `.work-solutions`, `.work-solutions-chapter`, `.button-container`, `button.h5`, `.content`, `.fragment-mask-animate`.
- **Détail** : chaque chapitre a un bouton `h5` avec numéro (`01`, `02`…) et titre. Le décalage vertical est calculé par `calc(var(--grid-margin) + var(--button-height) * var(--index) * 1px)`. Les images utilisent le masque rideau.
- **Où le voir** : section « Solutions » de la page reconstruite (accordéon à défilement avec boutons empilés).
