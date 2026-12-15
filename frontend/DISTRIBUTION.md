# Wakfu Optimizer 0.1.1 — version d’essai

Cette archive est une distribution source du planificateur web. Elle ne contient pas de programme Windows précompilé. Sa préparation locale ne signifie pas qu’une release publique est disponible.

## Installation locale

Prérequis — Node.js 22.12 ou supérieur dans la branche 22, npm, puis un navigateur récent. Depuis le dossier `frontend/` de l’archive extraite, exécuter les commandes suivantes.

```sh
npm ci
npm run lint
npm run test:calculations
npm run build
npm run start -- --hostname 127.0.0.1
```

Ouvrir `http://127.0.0.1:3000`. Les paquets npm sont téléchargés pendant l’installation. La construction utilise les polices système. L’interface dispose d’un catalogue d’objets fourni avec les sources. Les illustrations distantes sont facultatives et remplacées par un symbole lorsqu’elles ne chargent pas. Aucun jeu connecté ni identifiant n’est nécessaire pour consulter et préparer un build.

Les données optionnelles placées dans `data/wakfuli/`, à côté du dossier `frontend/`, sont prioritaires. Un fichier local malformé est signalé, sans masquer le problème par un autre catalogue.

## Recette reproductible

Installer le navigateur de test avec `npx playwright install chromium`. Démarrer le serveur de production sur le port de recette avec `npm run start -- --hostname 127.0.0.1 --port 35481`. Dans un deuxième terminal, toujours dans `frontend/`, exécuter les commandes suivantes.

```sh
node --test tests/data.test.mjs
TEST_URL=http://127.0.0.1:35481 npm run test:browser
npm audit --omit=dev
```

Sous PowerShell, définir `$env:TEST_URL = 'http://127.0.0.1:35481'` puis exécuter `npm run test:browser`. Les tests navigateur bloquent les requêtes vers les API et illustrations externes. Le workflow GitHub Actions joint lance les mêmes contrôles et ne publie rien.

## Sauvegarde

L’export JSON préserve le nom, la classe, le niveau et les identifiants des objets équipés. L’import limite la taille à 20 ko et retrouve les objets dans le catalogue installé. Un import invalide préserve le build courant. Le format v2 conserve également les bonus, les runes par emplacement, l’activation des enchantements, les priorités élémentaires, le favori et la préférence locale de visibilité. Les fichiers v1 restent acceptés : les réglages absents prennent les valeurs par défaut, avec un message explicite. Les saisies sont des bonus nets manuels, ajoutés une seule fois aux statistiques si Enchantements est activé et l’emplacement équipé, même sans effets sur l’objet. Les emplacements vides ne contribuent pas. Ne recopiez pas les effets déjà présents sur l’objet. Aucune conversion de rune ni règle du jeu n’est déduite ; les limites de saisie 10/20 appartiennent au prototype. Aucun partage en ligne n’est effectué.

## Contenu et licences

Le code du projet est sous la licence MIT jointe. Les licences des dépendances restent celles des paquets npm concernés.

Le catalogue d’objets et les icônes de jeu proviennent des fichiers déjà publics du projet, qui se réfèrent à Wakfu et Wakfuli. Le dépôt ne fournit pas de preuve autonome de leurs droits de redistribution. Leur présence dans cette archive locale ne constitue pas une autorisation de réutilisation. La publication publique de cette archive nécessite de clarifier ces droits ou de remplacer ces ressources par un contenu autorisé.

L’archive exclut les builds de joueurs, les journaux, les rapports de synchronisation, les anciens outils, les extensions de navigateur, les données d’installation personnelle, les dépendances installées et le dossier Git. `SOURCE-MANIFEST.json` donne la liste et les empreintes des fichiers inclus.

## Limites de la version d’essai

Les tests de calcul couvrent l’addition des effets pris en charge, les résistances élémentaires, le retrait d’équipement et les valeurs de base. Ils ne certifient pas les règles actuelles de Wakfu. Le catalogue comporte des objets au-dessus du niveau maximal 230 de l’interface actuelle. Les fonctionnalités de sorts, d’aptitudes et plusieurs commandes restent incomplètes ou désactivées. Les contrôles automatisés d’accessibilité sont complétés par des parcours au clavier, mais ne remplacent pas une recette avec lecteur d’écran.

## Préparer l’archive depuis le dépôt

Depuis la racine du dépôt, exécuter `python frontend/scripts/package-source.py CHEMIN_SORTIE`. Le script utilise une liste de fichiers autorisés, refuse les liens symboliques et les fichiers non suivis, contrôle les motifs de secrets et produit un ZIP déterministe avec `SHA256SUMS`. La vérification finale se fait après extraction dans un nouveau dossier, avec la recette ci-dessus. Aucun script de ce lot ne pousse de commit ni ne crée de release.
