# RKH Industry, site vitrine

Site de R.K.H Industry, entreprise de rénovation tous corps d'état à Paris. Écrit en **React Native** avec **Expo Router**, exporté en pages HTML statiques pour le référencement, hébergé sur **Vercel**.

## Démarrer

```bash
npm install
npm run web        # site en développement
npm run ios        # même code dans une application iOS
npm test           # tests
npm run typecheck  # vérification des types
npm run build      # export dans dist/ avec sitemap.xml et robots.txt
```

## Organisation

```
api/devis.ts         Fonction Vercel qui transmet les demandes de devis par e-mail
scripts/             Génération du sitemap, de robots.txt et de la page 404
src/app/             Une route par fichier ; [slug].tsx génère les 11 pages métier
src/components/ui/        Briques réutilisables
src/components/layout/    En-tête, menus, pied de page
src/components/sections/  Sections de page
src/components/forms/     Formulaire de devis
src/content/         Textes du site, sans code d'affichage
src/lib/             SEO, données structurées, règles du formulaire
src/theme/tokens.js  Couleurs et polices
```

## Modifier le contenu

| Besoin | Fichier |
| --- | --- |
| Téléphone, adresse, SIRET | `src/content/company.ts` |
| Textes d'une page métier | `src/content/services/` |
| Avis clients (section masquée tant que la liste est vide) | `src/content/reviews.ts` |
| Mentions légales | `src/content/legal.ts` |

Pour ajouter une page métier : ajouter son adresse dans `SERVICE_SLUGS` (`src/content/types.ts`), créer son fichier de contenu, puis la déclarer dans `src/content/services/index.ts`. TypeScript signale tout oubli, et le sitemap suit automatiquement.

## Variables d'environnement

Voir `.env.example`. Sans les variables Resend, le formulaire propose au visiteur d'envoyer sa demande depuis sa messagerie.

## Mise en ligne

Chaque push sur `main` déclenche un déploiement Vercel. Les réglages sont dans `vercel.json`.
