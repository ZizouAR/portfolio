# Site — Zineddine Ait Rabah, ingénieur logiciel indépendant

Site commercial de l'activité d'indépendant : il s'adresse aux clients en Algérie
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
| Réalisations (titre, descriptif, image obligatoire, lien facultatif) | `caseStudies` (+ images dans `public/realisations/`) |
| Références (section dédiée) | `references` (+ `public/logos/`) |
| Parcours (« À propos ») | `experiences` |
| FAQ | `faq` |
| Choix du formulaire de devis (types, budgets, délais) | `projectTypes`, `budgets`, `timelines` |

Ordre des sections : `app/page.tsx`. Titre et description pour Google : `app/layout.tsx`. Adresse du site
(balises Google, `sitemap.xml`, `robots.txt`) : `siteUrl` dans `profile`.

Section « Références » : une vignette par entrée de `references` (logo, activité, lien vers le site), dans l'ordre
de la liste. Chaque logo existe en deux versions, couleur pour le thème clair et blanche pour le sombre
(`LOGOS` dans `profile.ts`).

## Formulaire de devis

Les demandes partent par email depuis le serveur, avec [Resend](https://resend.com) (gratuit jusqu'à 3 000 emails
par mois) : `app/actions/send-quote.ts`. L'email arrive dans votre boîte ; « Répondre » écrit directement au client.

1. Créer un compte Resend, puis une clé d'API (*API Keys*).
2. Copier `.env.example` en `.env.local` et y mettre la clé (`RESEND_API_KEY`). Relancer `npm run dev`.
3. En ligne : les mêmes variables se définissent dans Portainer, sur la stack (voir « Déployer »).

Sans domaine vérifié, Resend envoie depuis son adresse de test et seulement à l'email du compte Resend : si ce
n'est pas celui de `profile.ts`, le mettre dans `QUOTE_TO_EMAIL`. Une fois le nom de domaine du site acheté, le
vérifier chez Resend (*Domains*) et choisir l'expéditeur avec `QUOTE_FROM_EMAIL`, par ex. `Site <devis@zineddine-aitrabah.com>`.

Si l'envoi échoue, le visiteur voit un message et un lien qui ouvre la demande, déjà rédigée, dans sa messagerie.
Les robots qui remplissent le champ invisible `website` sont ignorés sans envoi.

## Déployer

Le site tourne dans un conteneur Docker, déployé en stack Docker Swarm depuis Portainer, derrière Traefik.
**Chaque push sur `main` le met en ligne** (`.github/workflows/deploy.yml`) :

1. lint du code ;
2. construction de l'image (`Dockerfile` : Next.js en sortie `standalone`, Node 24, utilisateur non root) ;
3. envoi sur `ghcr.io/zizouar/portfolio`, avec deux tags : `latest` et le SHA du commit ;
4. appel du webhook de la stack Portainer, qui relit le dépôt et redéploie la stack avec l'image `latest`, retéléchargée.
   La nouvelle version démarre avant l'arrêt de l'ancienne ; si elle ne démarre pas, Swarm revient à l'ancienne.

Le suivi des déploiements est dans l'onglet *Actions* du dépôt GitHub.

### Mise en place (une seule fois)

**1. Première image.** Le premier push du workflow construit et pousse l'image (sans secret Portainer, il s'arrête
là, avec un avertissement).

**2. Rendre l'image publique.** Un paquet ghcr.io est privé à sa création, même si le dépôt est public. Sur GitHub :
profil → *Packages* → `portfolio` → *Package settings* → *Change visibility* → *Public* (irréversible ; l'image ne
contient aucun secret). Sinon, la garder privée et déclarer `ghcr.io` dans Portainer (*Registries*) avec un token
GitHub ayant le droit `read:packages`.

**3. Créer la stack dans Portainer, depuis le dépôt git** (le webhook de stack n'existe que pour une stack liée à un
dépôt) : *Stacks → Add stack*, nom `portfolio`, méthode *Repository* :

- *Repository URL* : `https://github.com/ZizouAR/portfolio` (dépôt public : pas d'authentification) ;
- *Repository reference* : `refs/heads/main` ;
- *Compose path* : `docker-compose.yml` ;
- *GitOps updates* activé, *Mechanism* : **Webhook** (pas *Polling* : il redéploierait avant que l'image soit
  construite), avec **Re-pull image** et **Force redeployment** cochés. Sans *Re-pull image*, Portainer garde
  l'ancienne image `latest` ; sans *Force redeployment*, une relance de la CI sur le même commit ne redéploie rien.

Puis dans *Environment variables* :

| Variable | |
|---|---|
| `RESEND_API_KEY` | obligatoire, le déploiement échoue sans elle |
| `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL` | facultatives (voir « Formulaire de devis ») |
| `DOMAIN` | nom de domaine du site, `zineddine-aitrabah.com` par défaut (le `www` y redirige) |
| `TRAEFIK_NETWORK` | réseau overlay de Traefik, `traefik-public` par défaut |
| `TRAEFIK_ENTRYPOINT` | entrypoint HTTPS de Traefik, `websecure` par défaut |
| `TRAEFIK_CERTRESOLVER` | resolver de certificats de Traefik, `letsencrypt` par défaut |
| `IMAGE` | autre image ou tag, `ghcr.io/zizouar/portfolio:latest` par défaut |

Traefik tourne en v3 avec le fournisseur docker (`--providers.docker`) : il lit les labels des **conteneurs** (`labels`
de la stack), pas ceux du service Swarm (`deploy.labels`). Les trois noms `TRAEFIK_*` doivent correspondre à sa
configuration :

- le réseau : `docker network ls --filter driver=overlay` sur un manager ;
- l'entrypoint et le resolver : dans la config statique de Traefik, `--entrypoints.<nom>.address=:443` et
  `--certificatesresolvers.<nom>.acme…` (ou leurs équivalents dans `traefik.yml`).

Aucun port n'est ouvert sur les nœuds : seul Traefik atteint le site. Le DNS du domaine doit pointer vers le Swarm
pour que Let's Encrypt délivre le certificat. La redirection HTTP → HTTPS se règle dans Traefik, sur l'entrypoint
HTTP.

**4. Brancher le webhook.** Une fois la stack **déployée** (un lien copié avant le déploiement n'est pas enregistré) :
*Stacks* → `portfolio` → section *GitOps updates* → copier l'URL du webhook (`https://<portainer>/api/stacks/webhooks/<id>`).
Sur GitHub : *Settings → Secrets and variables → Actions → New repository secret*, nom `PORTAINER_WEBHOOK_URL`, valeur
le lien copié. Portainer doit être joignable depuis internet : c'est GitHub qui appelle le webhook. Le lien suffit à
redéployer le site : il reste dans les secrets, nulle part ailleurs.

### Revenir à une version précédente

Dans Portainer, *Services* → `portfolio_web` → *Rollback*. Ou, pour fixer une version : dans les variables de la stack,
`IMAGE=ghcr.io/zizouar/portfolio:<sha du commit>` puis *Update the stack* (chaque image garde aussi le tag de son
commit) ; remettre `IMAGE` vide pour revenir à `latest`.

### Sans la CI

```bash
echo <TOKEN> | docker login ghcr.io -u <utilisateur-github> --password-stdin   # token avec write:packages
docker build -t ghcr.io/zizouar/portfolio:latest .
docker push ghcr.io/zizouar/portfolio:latest
```

Puis dans Portainer, *Update the stack* en cochant *Re-pull image*.
