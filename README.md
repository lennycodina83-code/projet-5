# MDD - Monde de Dév

Socle du projet 5 : un réseau social pour développeurs.

Ce dépôt reprend le [starter OpenClassrooms](https://github.com/OpenClassrooms-Student-Center/DFSJS-Prenez-en-charge-le-d-veloppement-d-une-application-full-stack-JavaScript-compl-te) au commit `0f1b3ea`. L'historique initial est conservé ; `origin` désigne le dépôt du projet et `upstream` le starter.

## État du projet

Le MVP permet de créer un compte, modifier son profil, gérer ses abonnements, publier un article ou un commentaire et lire le fil des thèmes suivis. La migration initiale crée les tables et le script de données initiales ajoute trois thèmes. Les pages adaptent leur mise en page à la largeur de l'écran.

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
| `npm test` | Lancer les tests unitaires avec Vitest |
| `npm run test:coverage` | Lancer les tests et produire le rapport de couverture V8 |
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
| Authentification | Better Auth, adaptateur Prisma et plugin `username` | Inscription, connexion par e-mail ou pseudo, sessions persistantes en base et révocation | Inscription, connexion et déconnexion implémentées |
| Tests unitaires | Vitest 5.1.2 et couverture V8 | Vérification des schémas Zod du compte, des articles et des commentaires dans Node.js | 28 tests passent |
| Tests d'intégration | Vitest et base PostgreSQL de test dédiée | Vérification des contraintes, relations et accès aux données sans toucher à la base de développement | À configurer avec les premiers modèles |
| Tests de parcours | Playwright | Parcours critiques, rendu des composants serveur asynchrones et vérification mobile/ordinateur | À installer et configurer |
| Qualité et performances | ESLint 9, TypeScript, `next build` et Lighthouse | Vérification statique, compilation et mesures sur les écrans livrés | Contrôles statiques disponibles ; audits Lighthouse à réaliser |

La recommandation pédagogique mentionne TypeScript 5.4 et Tailwind CSS 4.0. Le dépôt utilise TypeScript 5.9 en mode strict, dans la plage officiellement prise en charge par Zod 4 (5.5 et versions ultérieures), ainsi que Tailwind 4.1, de la même génération que 4.0. Les versions résolues sont verrouillées dans `package-lock.json`.

### Organisation par fonctionnalité

Une application Next.js rassemble le front-end et le back-end. Les pages servent d'interface et les opérations serveur sont organisées par fonctionnalité selon le modèle **Module / Controller / Service**.

- `app/` contient les pages et les layouts. Le groupe `app/(mdd)/` partage l'en-tête connecté sans changer les URL. Les Server Components appellent les services pour les lectures.
- `features/` regroupe les modules. `features/posts/` contient le controller, le service et les formulaires des articles et commentaires.
- Le controller expose les Server Actions du module. Il valide les champs avec Zod, vérifie la session pour les actions protégées et transmet l'identité du compte au service.
- Le service applique les règles métier et interroge PostgreSQL via le client Prisma partagé. Les services restent côté serveur et renvoient les données utiles à l'écran.
- `prisma/` contient le schéma et les migrations versionnées.
- `scripts/` et `compose.yaml` préparent l'environnement local.

```text
Formulaire -> controller (Server Action) -> service -> Prisma -> PostgreSQL
Server Component -> service de lecture -> Prisma -> PostgreSQL
Server Action d’authentification -> API serveur Better Auth -> adaptateur Prisma -> PostgreSQL
```

Pour l'inscription, le formulaire envoie le pseudo, l'e-mail et le mot de passe au controller. Celui-ci vérifie les champs avec Zod. Le service appelle Better Auth, qui enregistre le compte dans `User` et l'identifiant avec le mot de passe haché dans `Account`.

### Essayer le compte utilisateur

Depuis l'accueil, cliquer sur « S'inscrire », puis ouvrir « Se connecter ». Le formulaire de connexion accepte l'e-mail ou le pseudo. Une connexion réussie ouvre le fil à la même adresse que l'accueil public. L'en-tête donne accès aux **Articles**, aux **Thèmes**, au **Profil** et à la déconnexion.

Sur **Thèmes**, choisir « S’abonner ». Le bouton affiche ensuite « Déjà abonné ». Le thème apparaît dans la section **Abonnements** du **Profil**, d'où l'on peut se désabonner. Le profil propose trois formulaires séparés pour enregistrer le pseudo, l'e-mail et le mot de passe indépendamment.

Sur **Articles**, le fil affiche les articles des thèmes suivis, du plus récent au plus ancien par défaut. Le lien de tri inverse l'ordre. « Créer un article » permet de choisir un thème, saisir un titre et rédiger le contenu. La publication ouvre la page de détail, où l'on peut lire et ajouter des commentaires.

| Server Action | Données reçues | Traitement |
| --- | --- | --- |
| `register` | Pseudo, e-mail et mot de passe | Valide le formulaire avec Zod et crée le compte avec Better Auth. |
| `login` | E-mail ou pseudo et mot de passe | Vérifie les identifiants. Better Auth crée une session en base et le plugin `nextCookies` transmet le cookie persistant au navigateur. |
| `logout` | Cookie de la session courante | Révoque la session, efface le cookie et revient à l'accueil public. |
| `subscribe` | Identifiant du thème | Ajoute l'abonnement du compte connecté et actualise les listes de thèmes et le fil. |
| `unsubscribe` | Identifiant du thème | Supprime l'abonnement du compte connecté et actualise les listes de thèmes et le fil. |
| `updateUsername` | Nouveau pseudo | Valide le pseudo et met à jour le pseudo de connexion et le pseudo affiché dans Better Auth. |
| `updateEmail` | Nouvelle adresse e-mail | Demande la mise à jour à Better Auth et vérifie l'adresse enregistrée en base avant de confirmer. |
| `changePassword` | Mot de passe actuel et nouveau mot de passe | Vérifie la robustesse du nouveau mot de passe. Better Auth vérifie l'ancien et hache le nouveau. |
| `publishPost` | Thème, titre et contenu | Vérifie la session, valide l'entrée avec Zod, enregistre l'article et ouvre son détail. |
| `publishComment` | Article et contenu | Vérifie la session et valide l'entrée avant d'enregistrer le commentaire et d'actualiser le détail. |

Le parcours a été vérifié sur une base PostgreSQL de test le 4 décembre 2026. La connexion par e-mail et par pseudo a ouvert le même profil. La session a persisté après fermeture et relance de Chromium. La déconnexion a retiré le cookie et redirigé l'accès au profil vers la connexion.

Le 4 décembre 2026, un parcours Chromium avec deux comptes de test a aussi vérifié le refus des abonnements en double, le désabonnement d'un seul compte, le refus des pseudos et e-mails déjà pris et la connexion avec les nouveaux identifiants. ESLint, TypeScript et le build de production ont réussi.

### Authentification et protection des données

Better Auth est retenu pour sa gestion intégrée des comptes avec mot de passe et pour son plugin de connexion par pseudo. Auth.js et JWT sont cités comme exemples dans le modèle de justification ; ils ne sont pas imposés par les contraintes.

Les sessions sont conservées en base. Un cookie persistant et `HttpOnly` permet au serveur de retrouver la session après la fermeture du navigateur. La déconnexion révoque la session. Better Auth assure le hachage des mots de passe. Le serveur applique la règle de robustesse à l'inscription et au changement du mot de passe. Pour changer de mot de passe depuis le profil, l'utilisateur saisit son mot de passe actuel. Les comptes du MVP ont une adresse non vérifiée. Better Auth est configuré pour leur appliquer directement le changement d'e-mail.

Les Server Actions de connexion et de déconnexion utilisent `nextCookies`. Les pages authentifiées lisent la session auprès de Better Auth côté serveur. Les secrets restent dans les variables d'environnement du serveur.

Chaque Server Action protégée vérifie elle-même la session. Le controller transmet au service l'identifiant du compte connecté et Prisma enregistre la date automatiquement. Les contenus d'articles et de commentaires sont affichés comme du texte. Better Auth configure les cookies de session en `HttpOnly` et `SameSite=Lax`. Utiliser une valeur `https://` pour `AUTH_URL` sur un déploiement HTTPS afin d'activer le drapeau `Secure`.

### Intégration des maquettes

Tailwind applique d'abord la disposition mobile. Les cartes passent à deux colonnes lorsque l'espace le permet. L'en-tête partagé présente les liens sur ordinateur et un panneau sur mobile. Le panneau repose sur le composant Dialog de Radix UI, qui gère le focus et la touche Échap. Les contrôles gardent des libellés accessibles et un focus visible. Le nuage MDD est redessiné en CSS d'après la maquette.

Vérifications du 4 décembre 2026. ESLint, TypeScript et le build de production ont réussi. Sur une base de test, deux comptes ont permis de vérifier la publication, la saisie des commentaires, le filtre du fil, les deux sens de tri et le refus d'une publication après déconnexion. Les écrans ont été contrôlés dans Chromium à des largeurs de 320 à 1 440 px. Le menu mobile s'ouvre au clavier et la touche Échap rend le focus au bouton d'ouverture.

### Besoins métier qui guident les choix

- Comptes : e-mail et pseudo uniques, connexion avec l'un ou l'autre, session persistante, modification du profil et déconnexion.
- Mot de passe : au moins huit caractères avec minuscule, majuscule, chiffre et caractère spécial. La valeur ne doit pas être tronquée ou transformée silencieusement.
- Modèles métier : `User`, `Topic`, `Subscription`, `Post` et `Comment`, complétés par les modèles techniques de Better Auth.
- Abonnements : la clé composée `@@id([userId, topicId])` garantit un seul abonnement par couple utilisateur et thème. Le désabonnement se fait depuis le profil et le bouton se désactive après abonnement.
- Fil : articles des thèmes suivis ; tri chronologique ascendant ou descendant, porté par l'URL et appliqué en base.
- Articles et commentaires : auteur issu de la session et date définie sur le serveur ; un commentaire appartient à un article, sans réponse imbriquée.
- Interface : accueil, inscription, connexion, fil, thèmes, détail d'article, création d'article et profil, avec adaptation mobile/ordinateur, libellés de formulaire et navigation clavier.

Le MVP utilise les états React et les URL pour les interactions nécessaires. Les formulaires utilisent les Server Actions Next.js et les opérations du compte passent par l'API serveur de Better Auth.

### Mise en place restante

1. Configurer les tests d'intégration avec PostgreSQL et les parcours Playwright. Playwright couvrira les pages avec des composants serveur asynchrones.
2. Ajouter les contrôles automatisés, mesurer les performances des écrans et préparer la revue technique.

### Documentation des choix

Les justifications, limites, schémas, résultats de tests et mesures réelles alimenteront le rapport du projet. Aucune mesure ou couverture n'est présumée avant exécution.

- [Séparation des accès aux données avec Next.js](https://nextjs.org/docs/app/guides/data-security)
- [Intégration Better Auth avec Next.js](https://better-auth.com/docs/integrations/next)
- [Connexion par pseudo](https://better-auth.com/docs/plugins/username)
- [Sessions Better Auth](https://better-auth.com/docs/concepts/session-management)
- [Gestion des comptes Better Auth](https://better-auth.com/docs/concepts/users-accounts)
- [Mots de passe Better Auth](https://better-auth.com/docs/authentication/email-password)
- [Adaptateur Prisma de Better Auth](https://better-auth.com/docs/adapters/prisma)
- [Migration vers Prisma 7](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7)
- [Vitest avec Next.js](https://nextjs.org/docs/app/guides/testing/vitest)
- [Couverture V8 avec Vitest](https://vitest.dev/guide/coverage.html)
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
