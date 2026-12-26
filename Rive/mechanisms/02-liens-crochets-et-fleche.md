# Liens avec crochets et flèche

- **Déclencheur** : survol ou focus clavier d'un lien.
- **États** :
  - repos : le label seul (ou crochets visibles pour la variante `-variant-crochets-before`) ;
  - survol : les crochets `[` `]` apparaissent autour du label ; pour les liens « avant », la flèche → apparaît entre le crochet et le label ;
  - actif : crochets et flèche visibles en permanence.
- **Durée** : crochets 0.3 s ; flèche 0.25 s avec un délai de 0.05 s ; soulignement 0.4 s avec un délai de 0.08 s.
- **Courbe** : `cubic-bezier(0.32, 0.94, 0.6, 1)` (power2Out).
- **Éléments concernés** : `.ui-layout-link`, `.crochet-left`, `.crochet-right`, `.arrow`, `.ui-layout-link__label`, `.t-link`.
- **Détail** : les crochets sont positionnés en absolu à `-0.5em` du label et passent de `scale(0)` à `scale(1)`. La flèche (SVG 16×16, 0.8rem mobile / 1rem desktop) passe aussi de `scale(0)` à `scale(1)`.
- **Second mécanisme lié** : le soulignement (`t-link`) n'est pas un `text-decoration` mais un dégradé de fond dont la taille passe de `0 1px` à `100% 1px`.
- **Où le voir** : navigation, boutons « Contact », liens du pied de page.
