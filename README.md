# MDD - Monde de Dév

Socle du projet 5 : un réseau social pour développeurs.

Ce dépôt reprend le [starter OpenClassrooms](https://github.com/OpenClassrooms-Student-Center/DFSJS-Prenez-en-charge-le-d-veloppement-d-une-application-full-stack-JavaScript-compl-te) au commit `0f1b3ea`. L'historique initial est conservé ; `origin` désigne le dépôt du projet et `upstream` le starter.

## État du projet

L'environnement de développement est configuré. La migration initiale crée les tables du MVP et le script de données initiales ajoute trois thèmes. Le lien « S'inscrire » de l'accueil ouvre le formulaire de création de compte. Les parcours de connexion et les écrans connectés restent à développer.

## Prérequis

- Node.js **22**, version précise dans `.node-version` et `.nvmrc`.
- npm 10 (version indiquée dans `packageManager`).
- Docker Desktop démarré, avec le moteur Linux.
- Ports locaux 3000 (application) et 5432 (PostgreSQL) disponibles.

### Windows PowerShell

Depuis la racine du projet, activer Node.js pour le terminal courant :

```powershell
. .\scripts\dev-shell.ps1
```

Le script télécharge si nécessaire la version Windows x64 officielle de Node.js, vérifie son SHA-256 et la conserve dans `%LOCALAPPDATA%\mdd-dev\node`. Il adapte le `PATH` de ce terminal. Relancer cette commande dans chaque nouveau terminal du projet.

Sur les autres systèmes, utiliser son gestionnaire de versions Node.js avec `.nvmrc` ou `.node-version`.

Dans VS Code, ouvrir la racine du dépôt. Dans un fichier TypeScript, choisir **TypeScript: Select TypeScript Version**, puis **Use Workspace Version**. Dans le terminal PowerShell intégré, activer Node.js avec le script ci-dessus et vérifier sa version avec `node --version`.

## Installation et lancement

```bash
npm ci
npm run setup:env
npm run db:up
npm run db:migrate
npm run db:generate
npm run db:seed
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

`setup:env` crée `.env` à partir de `.env.example`, avec un mot de passe PostgreSQL et un secret d'authentification aléatoires. Il conserve un `.env` déjà présent. Ce fichier est ignoré par Git. Le service d'inscription utilise `AUTH_SECRET` et `AUTH_URL`.

PostgreSQL 17 est accessible uniquement sur l'interface locale, avec un volume Docker persistant. Les identifiants et le port sont dans `.env`. Après création du volume, modifier `POSTGRES_PASSWORD` dans `.env` ne modifie pas le mot de passe déjà enregistré dans PostgreSQL.

## Commandes

| Commande | Usage |
| --- | --- |
| `npm run dev` | Serveur Next.js avec rechargement automatique |
| `npm run check` | ESLint et vérification TypeScript |
| `npm run build` | Compilation de production |
| `npm start` | Serveur de production après compilation |
| `npm run db:up` | Démarrer PostgreSQL et attendre qu'il soit prêt |
| `npm run db:status` | État du conteneur |
| `npm run db:down` | Arrêter PostgreSQL en conservant les données |
| `npm run db:validate` | Valider la configuration et le schéma Prisma |
| `npm run db:generate` | Générer le client Prisma dans `generated/prisma/` |
| `npm run db:migrate` | Appliquer les migrations dans la base de développement |
| `npm run db:migrate -- --name nom_migration` | Créer et appliquer une migration de développement |
| `npm run db:seed` | Ajouter JavaScript, React et Bases de données |
| `npm run db:studio` | Explorer les tables et les données locales |

La migration `init` dans `prisma/migrations/` crée les tables du MVP et les tables techniques de Better Auth. Le schéma technique a été comparé à celui généré par le CLI Better Auth 1.7.28 avec le plugin `username`.

Le script `prisma/seed.mjs` utilise un identifiant fixe par thème. PostgreSQL ignore une insertion si cet identifiant existe déjà. On peut donc relancer `npm run db:seed` pour compléter les données sans créer de doublons.

Vérifications locales du 20 novembre 2026 sous Node.js 22.23.5. `npm ci`, `npm run check`, `npm run build`, `npm run db:validate` et `npm run db:generate` ont abouti. Le client Prisma a exécuté `SELECT 1` sur PostgreSQL 17. L'accueil répond en HTTP 200, et les routes de connexion et d'inscription restent à implémenter.

Vérifications du 27 novembre 2026. La migration `init` a été appliquée à la base locale. Le seed a ajouté trois thèmes, puis zéro au deuxième lancement. Les trois thèmes ont été lus avec Prisma et affichés dans Prisma Studio. ESLint, TypeScript et le build Next.js ont réussi après la migration.

## Stack retenue pour le MVP

Décisions établies à partir des contraintes techniques, des spécifications fonctionnelles, de la transcription de réunion, des maquettes ordinateur/mobile et du modèle de justification fournis. Les originaux restent conservés localement hors du suivi Git.

Les contraintes imposent Node.js 22, Next.js 16 App Router, TypeScript, React et un dépôt Git unique. PostgreSQL, l'ORM, l'authentification, les outils d'interface et de test sont des choix techniques à justifier. Les exemples du modèle de rapport ne constituent pas des fonctionnalités supplémentaires.

| Domaine | Choix retenu | Justification | État |
| --- | --- | --- | --- |
| Exécution | Node.js 22.23.5 et npm 10.9.9 | Respect de la version majeure imposée et installation reproductible | Installé |
| Framework | Next.js 16.4.6 App Router | Pages, Server Components, Server Actions et routes serveur dans une application | Installé |
| Interface | React 19.2.9 et TypeScript 5.9.3 en mode strict | Composants typés, types Node alignés sur la version 22 | Installé |
| Styles | Tailwind CSS 4.1.18 | Grilles et navigation responsive, avec les variables de thème du starter | Installé |
| Composants | shadcn/ui, primitives Radix UI et icônes Lucide | Composants réutilisables à adapter aux couleurs, espacements et comportements des maquettes | Outils installés ; composants à créer selon les besoins |
| Formulaires | Formulaires React, Server Actions, `useActionState` et `useFormStatus` | Soumission, erreurs et états d'attente gérés avec les outils déjà fournis par React/Next.js | Inclus dans le socle ; formulaires à développer |
| Validation | Zod 4.6.7 | Règles partagées et validation systématique des entrées sur le serveur | Installé |
| Base relationnelle | PostgreSQL 17 avec Docker Compose en développement | Relations entre utilisateurs, thèmes, abonnements, articles et commentaires ; contraintes d'intégrité | Connexion vérifiée localement |
| ORM et migrations | Prisma 7.10.1 et `@prisma/adapter-pg` | Accès typés, migrations versionnées et intégration avec PostgreSQL et Better Auth | Schéma métier et migration initiale disponibles |
| Authentification | Better Auth, adaptateur Prisma et plugin `username` | Inscription par mot de passe, connexion prévue par e-mail ou pseudo et sessions en base | Inscription implémentée. Connexion et déconnexion à intégrer |
| Tests unitaires et composants | Vitest, React Testing Library et jsdom | Validation des règles métier, schémas Zod et interactions des composants synchrones | À installer et configurer |
| Tests d'intégration | Vitest et base PostgreSQL de test dédiée | Vérification des contraintes, relations et accès aux données sans toucher à la base de développement | À configurer avec les premiers modèles |
| Tests de parcours | Playwright | Parcours critiques, rendu des composants serveur asynchrones et vérification mobile/ordinateur | À installer et configurer |
| Qualité et performances | ESLint 9, TypeScript, `next build` et Lighthouse | Vérification statique, compilation et mesures sur les écrans livrés | Contrôles statiques disponibles ; audits Lighthouse à réaliser |

La recommandation pédagogique mentionne TypeScript 5.4 et Tailwind CSS 4.0. Le dépôt utilise TypeScript 5.9 en mode strict, dans la plage officiellement prise en charge par Zod 4 (5.5 et versions ultérieures), ainsi que Tailwind 4.1, de la même génération que 4.0. Les versions résolues sont verrouillées dans `package-lock.json`.

### Organisation par fonctionnalité

Une application Next.js rassemble le front-end et le back-end. Les pages servent d'interface et les opérations serveur sont organisées par fonctionnalité selon le modèle **Module / Controller / Service**.

- `app/` contient les pages, les layouts et le Route Handler qui reliera Next.js à Better Auth. Les Server Components appellent les services pour les lectures.
- `features/` regroupe les modules. Par exemple, `features/subscriptions/` contiendra `subscription.controller.ts` et `subscription.service.ts`.
- Le controller expose les Server Actions du module. Il valide les champs avec Zod, vérifie la session pour les actions protégées et transmet l'identité du compte au service.
- Le service applique les règles métier et interroge PostgreSQL via le client Prisma partagé. Les services restent côté serveur et renvoient les données utiles à l'écran.
- `prisma/` contient le schéma et les migrations versionnées.
- `scripts/` et `compose.yaml` préparent l'environnement local.

Les modules seront créés au fil du développement.

```text
Formulaire -> controller (Server Action) -> service -> Prisma -> PostgreSQL
Server Component -> service de lecture -> Prisma -> PostgreSQL
Authentification -> route Better Auth -> adaptateur Prisma -> PostgreSQL
```

Pour l'inscription, le formulaire envoie le pseudo, l'e-mail et le mot de passe au controller. Celui-ci vérifie les champs avec Zod. Le service appelle Better Auth, qui enregistre le compte dans `User` et l'identifiant avec le mot de passe haché dans `Account`.

### Essayer l'inscription

Depuis l'accueil, cliquer sur « S'inscrire ». Un mot de passe trop faible affiche une erreur dans le formulaire. Une demande valide affiche une confirmation sur la page. Pour vérifier le compte en développement, ouvrir Prisma Studio et consulter la table `user`. La connexion sera ajoutée avec les parcours du MVP.

### Authentification et protection des données

Better Auth est retenu pour sa gestion intégrée des comptes avec mot de passe et pour son plugin de connexion par pseudo. Auth.js et JWT sont cités comme exemples dans le modèle de justification ; ils ne sont pas imposés par les contraintes.

Les sessions seront conservées en base. Un cookie persistant et `HttpOnly` permet au serveur de retrouver la session après la fermeture du navigateur. La déconnexion révoque la session. Better Auth assure le hachage des mots de passe. Le serveur applique la règle de robustesse à l'inscription et au changement du mot de passe, y compris sur les points d'entrée exposés par la bibliothèque. Pour changer de mot de passe depuis le profil, l'utilisateur confirme son mot de passe actuel.

L'intégration des appels d'authentification dans les Server Actions utilisera `nextCookies`. La protection des origines et la limitation des tentatives de connexion seront configurées dans Better Auth. Les secrets restent dans les variables d'environnement du serveur.

### Besoins métier qui guident les choix

- Comptes : e-mail et pseudo uniques, connexion avec l'un ou l'autre, session persistante, modification du profil et déconnexion.
- Mot de passe : au moins huit caractères avec minuscule, majuscule, chiffre et caractère spécial. La valeur ne doit pas être tronquée ou transformée silencieusement.
- Modèles métier : `User`, `Topic`, `Subscription`, `Post` et `Comment`, complétés par les modèles techniques de Better Auth.
- Abonnements : la clé composée `@@id([userId, topicId])` garantit un seul abonnement par couple utilisateur et thème. Le désabonnement se fait depuis le profil et le bouton se désactive après abonnement.
- Fil : articles des thèmes suivis ; tri chronologique ascendant ou descendant, porté par l'URL et appliqué en base.
- Articles et commentaires : auteur issu de la session et date définie sur le serveur ; un commentaire appartient à un article, sans réponse imbriquée.
- Interface : accueil, inscription, connexion, fil, thèmes, détail d'article, création d'article et profil, avec adaptation mobile/ordinateur, libellés de formulaire et navigation clavier.

Le MVP utilise les états React et les URL pour les interactions nécessaires. Les communications utilisent les mécanismes Next.js et le client d'authentification. La création d'un serveur Express séparé, d'un état global Redux ou d'une couche Axios n'est pas justifiée par les besoins identifiés.

### Mise en place restante

1. Développer la connexion, la déconnexion et les autres parcours du MVP en suivant les spécifications et les maquettes.
2. Ajouter les vérifications au rythme des parcours développés. Playwright couvre les pages avec des composants serveur asynchrones. Vitest couvre les fonctions et composants synchrones.
3. Ajouter les contrôles automatisés lorsque les premières suites existent, puis mesurer les performances des écrans livrés.

### Documentation des choix

Les justifications, limites, schémas, résultats de tests et mesures réelles alimenteront le rapport du projet. Aucune mesure ou couverture n'est présumée avant exécution.

- [Séparation des accès aux données avec Next.js](https://nextjs.org/docs/app/guides/data-security)
- [Intégration Better Auth avec Next.js](https://better-auth.com/docs/integrations/next)
- [Connexion par pseudo](https://better-auth.com/docs/plugins/username)
- [Sessions Better Auth](https://better-auth.com/docs/concepts/session-management)
- [Mots de passe Better Auth](https://better-auth.com/docs/authentication/email-password)
- [Adaptateur Prisma de Better Auth](https://better-auth.com/docs/adapters/prisma)
- [Migration vers Prisma 7](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7)
- [Vitest avec Next.js](https://nextjs.org/docs/app/guides/testing/vitest)
- [Playwright avec Next.js](https://nextjs.org/docs/app/guides/testing/playwright)

## Audit des dépendances

Audit du 20 novembre 2026 après migration de Prisma : 16 alertes, dont 10 modérées et 6 élevées, et aucune critique. `npm audit --omit=dev` signale trois alertes élevées dans la chaîne `prisma` → `@prisma/config` → `effect`.

Audit du 4 décembre 2026 après l'ajout de Better Auth. La mise à jour ciblée de `cross-spawn` vers 7.1.2 a retiré l'alerte critique apparue depuis le précédent audit. Le total est de 10 alertes modérées et 6 élevées, dont 3 élevées dans l'audit des dépendances de production.

Ces alertes restent à traiter. Les corrections proposées impliquant des changements majeurs ou une rétrogradation des outils n'ont pas été appliquées automatiquement. Relancer `npm audit` pour consulter l'état courant.

## Références

- [Next.js](https://nextjs.org/docs)
- [Prisma](https://www.prisma.io/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [TypeScript](https://www.typescriptlang.org/docs)
- [Versions de TypeScript prises en charge par Zod](https://zod.dev/#requirements)
