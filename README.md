# MPL Interclub Championship 2027 — site public (v1, prévisionnel)

Microsite statique FR/EN (Next.js 14, export statique, Tailwind). Aucune base de données.

## Lancer
```
npm install
npm run dev      # développement
npm run build    # génère ./out (à déployer tel quel)
```

## Contenu à mettre à jour
Tout le texte est dans `src/lib/content-*.ts` (bilingue FR/EN) :
- `content-main.ts` : chiffres clés, hero, date de coup d'envoi (`SEASON_START`)
- `content-season.ts` : calendrier et divisions
- `content-clubs.ts` : clubs et logos (`public/club-logos/`)
- `content-info.ts` : règles, partenaires, contact, pied de page

Lien direct anglais : `?lang=en`.

## Règles de publication
- Formulations « prévisionnel » / « jusqu'à 64 équipes » (D-019).
- Ni Spice, ni AfrAsia, ni Padel Federation, ni tarifs tant que non validés.
- Ne pas déployer sur le projet Vercel `mpl-interclub-dashboard` (site 2026 en production).
