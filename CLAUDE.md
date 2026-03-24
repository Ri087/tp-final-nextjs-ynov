@AGENTS.md

# Code

- Pas de commentaires dans le code
- Utiliser pnpm comme gestionnaire de paquets

# Conventions Git

- **Jamais** de `Co-Authored-By` dans les commits
- Messages de commit en français, très concis
- Préfixes de commit : `feat:` ou `fix:` uniquement
- Nommage des branches : `feat/` ou `fix/`
- Pas de PR, on push directement

# Consignes du projet - TP Final Next.js

Mini-application de gestion, affichage et suivi d'offres d'emploi.

Lien maquette Figma : https://www.figma.com/design/Sqs36hizjMhmKYLwF5iloh

## Étapes

0. Créer une nouvelle instance de NextJS, versionnée dans un repository Github et hébergée sur Vercel. Fournir le lien Vercel accessible depuis internet ainsi que le repository Github au formateur.

1. Toutes les offres d'emploi seront administrées via Prismic. Chaque offre doit posséder sa propre page dédiée, affichant l'ensemble de son contenu.

2. Chaque offre devra être associée à une ou plusieurs technologies. Un nuage de technologies (tag cloud) sera généré et affiché sur la page d'accueil à partir de ces données, et devra permettre lors du clic sur un tag d'afficher les offres qui lui sont reliées.

3. L'offre contient un ou plusieurs emails administrateurs, configuré dans Prismic : l'envoi d'un email contenant son commentaire.

4. Lorsque vous arrivez sur le site, vous devez vérifier que les offres pinées dans votre profil sont bien encore disponibles sur Prismic.

5. Vous devrez ajouter un système de pagination aux offres.
