# Panneau de consentement cookies et popups

- **Déclencheur** : apparition au chargement si aucun choix n'est enregistré ; clic sur « Manage cookies » pour le panneau détaillé.
- **États** :
  - caché (pas de classe `--visible`) ;
  - visible (`--visible`) ;
  - panneau détaillé (`.app-consent-manager__thorough`) avec interrupteurs en pilule.
- **Durée** : 0.3 s pour l'entrée/sortie (`transform: translateY(16px)` → 0 + opacité) ; interrupteurs 0.4 s ; rotation du chevron retour 0.4 s.
- **Courbe** : `power2Out`.
- **Éléments concernés** : `.app-consent-manager__simple`, `.app-consent-manager__thorough`, `.app-consent-manager__buttonItem`, `.app-consent-manager__cookieInner`.
- **Détail** : carte blanche en bas à gauche, largeur 375 px, ombre `drop-shadow(0 0 50px rgba(0,0,0,.15))`, boutons empilés avec bordure noire 1 px et texte en capitales. Interrupteur : 34×20 px, rayon 999 px, pastille de 15 px (rayon 50 %).
- **Où le voir** : bouton « Cookies » en bas à gauche de la page reconstruite et artboard « Consent » de la bibliothèque Rive.
