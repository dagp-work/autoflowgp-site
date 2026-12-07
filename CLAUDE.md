# AutoFlowGP — site vitrine

Eleventy 3 + Tailwind CSS 3 + Alpine.js, déployé par Netlify à chaque push sur `main`. Contenu en français.

- `npm run dev` : serveur local · `npm run build` : build dans `_site/` · `npm run check` : build + contrôle qualité (obligatoire avant tout push sur `main`).
- Pages : `src/*.njk` · articles : `src/blog/posts/AAAA-MM-JJ-slug.md` · composants : `src/_includes/components/` · menu et infos du site : `src/_data/site.json`.
- Layout de référence : `layouts/base.njk`.
- SEO : `sitemap.xml` et `robots.txt` générés automatiquement (`src/sitemap.njk`, `src/robots.njk`), URL canonique posée par le layout. Une page à exclure de Google : `noindex: true` dans son front-matter.

## Maison mère

Ce site fait partie des projets AutoFlowGP gérés depuis `dagp-work/autoflowgp-hq`, qui contient la bibliothèque de skills partagés et les règles communes.

- Skills venant du hub : listés dans `.claude/skills.txt`, copiés dans `.claude/skills/` avec un fichier `.source-hq`. **Ne pas les modifier ici** : modifier dans le hub, puis `node <autoflowgp-hq>/outils/skills.mjs installer <ce-projet>`.
- Nouveau skill : s'il sert à d'autres projets ou à l'entreprise (marque, devis, motion, design…), il va dans le hub, pas ici. Seuls les skills liés au code ou au déploiement de ce site restent dans ce dépôt.

## Skills du dépôt (`.claude/skills/`)

| Skill | Origine | Quand |
|---|---|---|
| `charte-autoflowgp` | hub | Avant d'écrire ou styliser quoi que ce soit (ton, couleurs, classes). |
| `impeccable` | hub | Design : critique, finition, responsive, nouvelle page (`/impeccable …`). Fiche produit : `PRODUCT.md`. |
| `choix-ui` | hub | Avant d'ajouter une bibliothèque de composants, une animation ou un effet (site sans React : GSAP, Uiverse). |
| `nouvel-article` | site | Nouvel article de blog. |
| `nouvelle-page-service` | site | Nouvelle page d'offre, secteur ou landing. |
| `verif-avant-deploy` | site | Avant un push/merge sur `main`, ou après toute modification de contenu. |

Ne jamais inventer témoignages, clients, chiffres de résultat ni identifiants : demander.
Ne jamais demander, utiliser ni écrire dans le dépôt un mot de passe ou une clé secrète.

Formulaires : Netlify Forms (`data-netlify="true"`, champ caché `form-name`, honeypot `site-web`), redirection vers `/merci/`. Les messages arrivent dans Netlify → Forms.
