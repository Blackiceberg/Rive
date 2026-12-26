# Citation avec retrait de colonne

- **Déclencheur** : simple mise en page (pas d'interaction), apparition au défilement.
- **États** : texte de citation, puis source avec carré.
- **Durée** : apparition 0.6 s `power2InOut` (fondu), ou 0.7 s `power2Out` (montée).
- **Éléments concernés** : `.work-quote`, `blockquote.quote`, `.work-quote__source`, `.work-quote__cube`.
- **Détail** : la citation est en `font-size: max(24px, 5.6rem)` avec un interligne de 1.1 et un retrait de `4 colonnes + 4 gouttières` sur desktop (`1 colonne + 1 gouttière` sur mobile). La source est placée à partir de la colonne 9 sur 24. Le carré de 8 px devant l'auteur est un pseudo-élément.
- **Où le voir** : section « Témoignage » de la page reconstruite.
