# Documentation et rapport du projet MDD

Version du MVP `0.1.0` · Projet 5 OpenClassrooms

MDD permet à des développeurs de suivre des sujets de programmation, de publier des articles et d'en discuter. Le fil présente les articles des thèmes auxquels le compte connecté est abonné. Les écrans reprennent les parcours des maquettes ORION sur téléphone, tablette et ordinateur.

## Lancer et essayer le projet

Le [README](README.md#installation-et-lancement) donne les commandes pour préparer Node.js, générer les variables locales, démarrer PostgreSQL et appliquer la migration. Après le démarrage, ouvrir [l'application locale](http://localhost:3000), s'inscrire, puis se connecter. Suivre **React** dans **Thèmes**, créer un article dans ce thème, revenir au fil et ajouter un commentaire depuis le détail.

| Parcours | Page | Opération effectuée |
| --- | --- | --- |
| Accueil ou fil | `/` | L'accueil public propose l'inscription et la connexion. Avec une session, le serveur charge le fil. |
| Inscription et connexion | `/register`, `/login` | Créer un compte et se connecter avec son e-mail ou son pseudo. |
| Thèmes | `/topics` | Afficher les thèmes et s'abonner. |
| Profil | `/profile` | Modifier son compte et se désabonner. |
| Articles | `/articles/new`, `/articles/[id]` | Publier, lire et commenter. |

## Architecture et choix techniques

```mermaid
flowchart LR
    A["Formulaire React"] --> B["Controller · Server Action"]
    B --> C["Service"]
    B --> D["Validation Zod"]
    B --> E["Better Auth · session"]
    C --> F["Prisma"]
    E --> F
    F --> G[("PostgreSQL")]
    H["Page serveur Next.js"] --> C
```

- **Next.js App Router** rassemble les pages, les lectures et les actions serveur dans une application. Les pages chargent les données côté serveur. Les formulaires interactifs utilisent des composants client.
- **Module / Controller / Service** sépare les fonctionnalités dans `features/`. Le controller valide les données, identifie le compte pour les actions protégées et renvoie le résultat au formulaire. Le service accède aux données avec Prisma. [Organisation et Server Actions](README.md#organisation-par-fonctionnalité)
- **TypeScript et Zod** servent à deux moments différents. TypeScript vérifie les types pendant le développement. Zod contrôle la saisie réellement reçue pendant l'exécution. [Règles du compte](features/auth/auth.validation.ts) · [Règles des publications](features/posts/post.validation.ts)
- **Better Auth** gère le hachage du mot de passe, la connexion par e-mail ou pseudo et les sessions persistantes. Le navigateur conserve un cookie. Le serveur lit la session associée en base et vérifie le compte à chaque action protégée. La déconnexion révoque la session. [Service d'authentification](features/auth/auth.service.ts)
- **Prisma et PostgreSQL** fournissent un accès typé et des contraintes relationnelles. La migration crée les tables et le seed ajoute les thèmes initiaux. [Schéma Prisma](prisma/schema.prisma)
- **Tailwind CSS et Radix UI** servent à adapter les grilles et les formulaires. Radix gère notamment le focus et la touche Échap dans le panneau de navigation mobile. [En-tête](components/app-header.tsx)

### Données et lectures

| Modèle | Lien principal |
| --- | --- |
| `User` | Un compte peut avoir des articles, des commentaires, des abonnements et des sessions. |
| `Topic` | Un thème peut regrouper plusieurs articles et plusieurs abonnés. |
| `Subscription` | Le couple `userId`, `topicId` est la clé primaire. Il identifie un seul abonnement. |
| `Post` | Un article appartient à un thème et a un auteur. |
| `Comment` | Un commentaire appartient à un article et a un auteur. |
| `Account`, `Session`, `Verification` | Tables d'authentification gérées par Better Auth. |

Le fil utilise `getFeed`, qui filtre les articles en base sur les abonnements du compte connecté et applique le tri demandé. Le détail utilise `getPost` pour lire l'article et ses commentaires. Les actions d'écriture et leurs entrées sont listées dans le [README](README.md#essayer-le-compte-utilisateur).

## Vérifications et revue technique

| Contrôle | Résultat consigné |
| --- | --- |
| Installation de livraison | `npm ci`, génération de l'environnement et des types sur une copie propre. Migration sur un PostgreSQL isolé. Le seed a ajouté trois thèmes au premier lancement et zéro au second. |
| Tests unitaires Vitest | 28 tests sur les schémas Zod du compte, des articles et des commentaires. |
| Couverture V8 | 100 % des lignes et des branches sur les deux fichiers de validation. |
| Recette réalisée à l'étape 6 | Parcours sur PostgreSQL avec deux comptes dans Chromium, tri du fil, souscription et désabonnement, publications et fermeture de session. |
| Suites versionnées | Intégration PostgreSQL prévue au 7B et parcours Playwright prévus au 7C. |
| Performance | Les mesures Lighthouse restent à faire pour la revue 7D. |

`npm test` lance les tests unitaires. `npm run test:coverage` génère le rapport dans `coverage/index.html`. Le premier test passe `Dev123!x` au schéma Zod et vérifie que la valeur est acceptée à la longueur minimale de huit caractères. Les tests de rejet isolent ensuite chaque règle. [Test du mot de passe](features/auth/auth.validation.test.ts)

La séparation des modules, la validation serveur et les contraintes de la base sont les points à montrer dans le code. Les prochains travaux concernent les suites d'intégration et de parcours, les mesures de performance et le suivi des trois alertes remontées par l'audit des dépendances de production. [Audit des dépendances](README.md#audit-des-dépendances)

## FAQ utilisateur

**Comment me connecter après l'inscription ?** Ouvrir **Se connecter**. Saisir l'adresse e-mail ou le pseudo choisi, puis le mot de passe.

**Pourquoi mon fil est-il vide ?** Le fil affiche les articles des thèmes suivis. Ouvrir **Thèmes**, s'abonner à un sujet et vérifier qu'un article existe dans ce thème.

**Où retirer un abonnement ?** Ouvrir **Profil**, puis sélectionner **Se désabonner** dans la section **Abonnements**.

**Pourquoi mon nouveau mot de passe est-il refusé ?** Il faut saisir le mot de passe actuel et choisir au moins huit caractères avec une majuscule, une minuscule, un chiffre et un caractère spécial.

**Que faire si la page revient à la connexion ?** Se reconnecter pour ouvrir une nouvelle session, puis revenir à la page souhaitée.

**L'application locale ne démarre pas. Que vérifier ?** Vérifier que Docker Desktop tourne, que `npm run db:status` affiche PostgreSQL prêt et que le terminal utilise la version de Node indiquée dans le README.

## Préparer la review

### Démo et ordre de lecture

| À montrer dans l'appli | À retrouver dans le code | À savoir expliquer |
| --- | --- | --- |
| Connexion par pseudo ou e-mail | [Formulaire](features/auth/login-form.tsx) → [controller](features/auth/auth.controller.ts) → [service](features/auth/auth.service.ts) | La création de session, le rôle du cookie et ce que fait la déconnexion. |
| Abonnement à React | [Controller](features/subscriptions/subscription.controller.ts) → [service](features/subscriptions/subscription.service.ts) → [schéma Prisma](prisma/schema.prisma) | Pourquoi la clé composée empêche deux abonnements identiques et pourquoi la suppression cible le compte courant. |
| Fil trié et filtré | [Accueil](app/%28mdd%29/page.tsx) → [service des articles](features/posts/post.service.ts) | D'où viennent le compte et l'ordre du tri. La requête filtre par abonnement et trie par date. |
| Publication d'un article et d'un commentaire | [Formulaire de publication](features/posts/post-form.tsx) → [controller](features/posts/post.controller.ts) → [service](features/posts/post.service.ts) | Le formulaire fournit le texte et l'identifiant utile. L'auteur vient de la session et la date de la base. |
| Modification du profil | [Formulaires](features/profile/profile-forms.tsx) → [controller](features/profile/profile.controller.ts) → [service](features/profile/profile.service.ts) | Pourquoi le changement de mot de passe demande l'ancien et comment le service vérifie l'e-mail enregistré. |
| Premier test unitaire | [Schéma](features/auth/auth.validation.ts) → [test Vitest](features/auth/auth.validation.test.ts) → [configuration V8](vitest.config.mts) | La différence entre résultat attendu, résultat obtenu et couverture du code. |

### Exemple à refaire de mémoire

Dans un article, saisir un commentaire et appuyer sur **Envoyer**. Ouvrir ensuite `publishComment` dans le controller. Repérer l'appel à `requireCurrentUser`, le contrôle du texte avec `safeParse`, la création via `createComment` et enfin `revalidatePath`, qui actualise le détail. Relier chaque appel à un effet visible et retrouver le modèle `Comment` dans le schéma.

Puis refaire le parcours avec deux comptes. L'un s'abonne à React, l'autre voit un fil différent. Se déconnecter et vérifier l'accès à une page privée. Terminer en relançant `npm test` et en expliquant à voix haute pourquoi `Dev123!x` est accepté et `Dev1234x` est refusé.

### Questions à travailler

1. Où la validation d'un formulaire se fait-elle et pourquoi passe-t-elle côté serveur ?
2. Comment le controller retrouve-t-il l'auteur d'une publication ?
3. Qu'est-ce qui garantit l'unicité d'un abonnement si deux clics arrivent presque en même temps ?
4. Quelle partie du code est couverte par V8 et quels parcours seront encore automatisés ?
5. Pourquoi lancer la migration, la génération du client et le seed lors de l'installation ?

Les outils utilisés et les vérifications reproductibles figurent dans ce document. Pour la review, noter les parcours que tu as rejoués toi-même, les choix que tu peux justifier et les points nécessitant une deuxième lecture.
