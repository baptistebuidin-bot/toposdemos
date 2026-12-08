# Topos & Demos — site académique trilingue (FR / EN / EL)

Site vitrine du programme de recherche international **Topos & Demos**, porté conjointement par l'Université Panteion des sciences sociales et politiques (Athènes) et Protagoras – IHECS (Bruxelles).

Stack : Vite 5 + React 18 + TypeScript (strict), CSS éditorial maison, routage par hash (aucune dépendance de routage).

## Commandes

```bash
npm install
npm run dev       # serveur de développement
npm run build     # tsc + build de production dans dist/
npm run preview   # prévisualisation du build
```

## Arborescence

- `src/config.ts` — **toutes** les URLs externes (PDF, sites partenaires, contact, réseaux sociaux, images). C'est le seul fichier à modifier pour ajouter les vrais liens.
- `src/i18n/fr.ts`, `en.ts`, `el.ts` — contenus éditoriaux par langue, typés par `src/i18n/types.ts` (la parité structurale est vérifiée à la compilation).
- `src/pages/` — les 5 pages (Accueil, Projet, Activités, Partenaires, Publication & ressources).
- `src/components/` — Header, Footer, LanguageSwitcher, PdfLink, etc.
- `public/images/` — gravures architecturales extraites des programmes 2026.

## Remplacer les placeholders

Toute valeur commençant par `PLACEHOLDER_` dans `src/config.ts` est affichée sur le site comme mention « lien à venir » au lieu d'un lien cassé. À compléter :

| Placeholder | Description |
|---|---|
| `PLACEHOLDER_PDF_*` (5 occurrences) | URLs publiques des PDF hébergés à l'extérieur (rapport du séminaire FR/EN, programmes 2026, appel à contributions) |
| `PLACEHOLDER_LOGO_PANTEION` / `PLACEHOLDER_LOGO_PROTAGORAS` | Chemins des logos officiels (ex. `images/logos/panteion.png`) |
| `PLACEHOLDER_CONTACT_EMAIL` | Adresse de contact du programme |

Les sites partenaires sans URL confirmée sont à `null` dans `partnerSites` (affichés sans lien).

## Version grecque

Le dictionnaire `src/i18n/el.ts` porte l'indicateur `meta.greekReviewPending: true` : la traduction grecque doit être relue par un relecteur académique de langue maternelle avant publication. Une fois relue, retirer l'indicateur.

## Déploiement

Le build (`dist/`) est entièrement statique : il peut être servi par n'importe quel hébergeur de fichiers statiques. Le routage utilise des hashes (`#/activites`), aucune réécriture d'URL côté serveur n'est nécessaire.
