# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Indépendants, commerces et petites équipes d'Île-de-France qui perdent chaque semaine des heures sur des tâches répétitives : rappels, relances, devis, factures, réponses aux mêmes questions, suivi des clients. Quatre secteurs sont servis à égalité : restaurants ; coiffure, beauté et bien-être ; tourisme et loisirs ; artistes et créateurs de contenu. Le visiteur n'est pas technicien : il arrive le plus souvent par un article de blog ou une page secteur qui décrit un problème de son métier, et cherche à savoir si cela peut se régler simplement et pour combien.

## Product Purpose

Site vitrine d'AutoFlowGP, l'activité d'automatisation d'Axel. Il explique ce qui peut être automatisé, avec quels outils et à quel prix, puis amène le visiteur à agir. Une visite réussie aboutit à l'une de ces deux actions, toutes deux par le formulaire de contact (`/contact/`) : choisir un pack à prix affiché et demander un devis, ou décrire un cas pour un projet sur mesure.

## Positioning

Une seule personne de bout en bout : celui qui fait l'audit construit les automatisations, forme le client et assure le suivi, sans intermédiaire. Il part des outils que le client utilise déjà au lieu de tout remplacer, et affiche ses prix. Le profil d'Axel associe une formation en informatique (web et réseaux) et des métiers au contact des gens (vendeur, conseiller, formateur, moniteur).

## Operating Context

- Outils mis en œuvre : Make, Zapier, Notion, Stripe, Webflow.
- Projet en quatre temps : audit, mise en place, formation, suivi. Le client valide les textes des messages avant la mise en route.
- Réponse aux demandes sous 24 à 48 h ouvrées.
- Les messages du formulaire arrivent dans Netlify Forms.

## Capabilities and Constraints

- Site statique Eleventy 3, Tailwind CSS 3 et Alpine.js, déployé par Netlify à chaque push sur `main`. Contenu entièrement en français.
- Pages : accueil, services (3 packs et 4 pages secteur), à propos, blog, contact, merci.
- Packs : Starter (150–250 €), Pro (400–600 €), Premium (800–1 200 €). Il n'y a pas de paiement en ligne : chaque pack mène à une demande de devis.
- Formulaires Netlify Forms avec honeypot `site-web`, redirection vers `/merci/`.
- Contrôle qualité obligatoire avant mise en production : `npm run check`.

## Brand Commitments

- Nom : AutoFlowGP. Charte de marque (couleurs, classes Tailwind maison, ton) dans le skill `charte-autoflowgp`, venu de la maison mère `autoflowgp-hq`.
- Voix : à la première personne (« je »), directe et concrète, avec des exemples de métiers réels plutôt que du jargon.
- Engagements publics, repris dans tous les articles : partir des outils du client ; le client garde la main ; respect du RGPD et des règles des plateformes ; pas de promesse en l'air ; chaque scénario est surveillé ; tout est documenté et transmis, sans dépendance.

## Evidence on Hand

Aucun témoignage, cas client, logo client ni chiffre de résultat pour l'instant. Rien de tout cela ne doit être inventé. Le site s'appuie sur la méthode, les engagements, les prix affichés et des schémas d'automatisation illustratifs. Contenus réels disponibles : 13 articles de blog sectoriels (`src/blog/posts/`) et 4 pages secteur (`src/services/`).

## Product Principles

1. Chaque page mène à une action claire : demande de devis pour un pack ou description d'un cas.
2. Parler le langage du métier du visiteur, pas celui des outils.
3. La confiance vient de la transparence (prix, méthode, limites), jamais de preuves fabriquées.
4. Aucun secteur n'est privilégié : chacun doit pouvoir se reconnaître.
