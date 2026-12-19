# Site — Zineddine Ait Rabah, ingénieur logiciel indépendant

Site commercial de l'activité d'indépendant : il s'adresse aux clients (startups, PME, agences, en Algérie)
et les amène vers une demande de devis. Une seule page, en français, thème clair/sombre.

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Framer Motion · lucide-react / react-icons

## Développer

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # build de production
```

## Où modifier quoi

Tout le texte du site est dans `app/data/profile.ts`, les sections ne font que l'afficher.

| Je veux changer… | Dans `app/data/profile.ts` |
|---|---|
| Identité, email, liens, délai de réponse | `profile` |
| Arguments sous les boutons de l'accueil, chiffres clés | `reassurances`, `stats` |
| Cibles (« Pour qui ») | `audiences` |
| Fil d'Ariane (rail vertical à gauche) et liens du pied de page | `sections` (même ordre que `app/page.tsx`) |
| Services | `services` |
| Arguments « Pourquoi moi » | `strengths` |
| Étapes d'un projet | `steps` |
| Réalisations | `caseStudies` |
| Références (section dédiée) | `references` (+ `public/logos/`) |
| Parcours (« À propos ») | `experiences` |
| FAQ | `faq` |
| Choix du formulaire de devis (types, budgets, délais) | `projectTypes`, `budgets`, `timelines` |

Ordre des sections : `app/page.tsx`. Titre et description pour Google : `app/layout.tsx`.

Section « Références » : une vignette par entrée de `references` (logo, activité, lien vers le site), dans l'ordre
de la liste. Chaque logo existe en deux versions, couleur pour le thème clair et blanche pour le sombre
(`LOGOS` dans `profile.ts`).

## Formulaire de devis

Il n'y a pas de serveur d'envoi : le formulaire ouvre la messagerie du visiteur avec la demande déjà rédigée.
Pour recevoir les demandes directement, brancher un service (Resend, Formspree…) dans `app/partials/home/quote.tsx`.

## Déployer

Le plus simple : importer le dépôt sur [Vercel](https://vercel.com/new). Chaque push sur `main` redéploie le site.
