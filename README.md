# Wakfu Optimizer

Prototype de planification de builds Wakfu. L’interface active se trouve dans `frontend/` et utilise Next.js, React et TypeScript. Elle consulte les fichiers JSON locaux du dépôt. L’interface charge les données JSON versionnées dans `frontend/public/data/`. Un fichier de même nom placé dans `data/wakfuli/` est prioritaire pour utiliser une version locale. Les calculs et les données nécessitent une validation avec la version actuelle du jeu.

Aucune release installable n’est publiée sur GitHub au contrôle du 15 décembre 2026. Le dépôt fournit du code source. Le lancement local et la recherche d’objets ont été vérifiés le 15 décembre 2026 avec les données fournies.

## Préparer l’interface

Utiliser Node.js 22 et npm. Depuis un clone complet du dépôt, ouvrir un terminal dans `frontend/`, puis installer les dépendances et lancer le serveur.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Consulter `http://127.0.0.1:3000`. Aucun dossier de données supplémentaire n’est nécessaire. Pour chaque fichier, l’API cherche d’abord dans `../data/wakfuli/`, puis dans `public/data/` si le fichier local est absent. Un fichier local illisible ou JSON invalide produit une erreur explicite et ne déclenche pas de repli silencieux.

## Construire une version locale

Depuis `frontend/`, exécuter les commandes suivantes.

```sh
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1
```

La construction utilise les polices système et ne télécharge aucune police. Le serveur Next.js doit conserver `public/data/` et, si des données locales sont utilisées, l’accès au dossier voisin `data/wakfuli/`. Une publication statique de ce seul dossier ne fournit pas l’API de données.

## Organisation

- `frontend/` contient l’interface active et son API locale.
- `frontend/public/data/` fournit les données versionnées de démarrage.
- `data/wakfuli/`, facultatif, fournit les données locales prioritaires.
- `engine/` contient le moteur Python historique, indépendant de l’interface active.
- `app.py` est l’ancienne interface NiceGUI et contient un chemin de poste Windows spécifique. Ce fichier ne constitue pas le démarrage du projet actuel.
- `wakfu-dev-extension-v5/` est un outil de développement historique. Il n’est pas requis pour consulter le planificateur.

Consulter [l’architecture](ARCHITECTURE.md) pour les détails techniques et [le profil de Samir Medjaher](https://duperopope.github.io/SamirMedjaher/) pour les autres projets.

## Vérifications du chargement des données

Sur un clone sans `data/wakfuli/`, le serveur local a chargé 7 686 objets et la recherche d’un objet a fonctionné dans Chromium sans accès aux services applicatifs externes. Le fichier local prioritaire, le repli public, le rejet des noms invalides, le fichier introuvable et le JSON local malformé ont également été vérifiés.

La compilation de production, la vérification TypeScript et le contrôle ESLint réussissent. ESLint ne signale plus d’erreur ni d’avertissement. L’audit npm des dépendances de production ne signale aucune vulnérabilité connue au contrôle du 15 décembre 2026 après mise à jour vers Next.js 16.5.1. Le serveur de production construit a été testé dans Chromium avec les mêmes données et scénarios que ci-dessus. Les polices système remplacent les dépendances aux polices absentes ou distantes.

La validation porte sur le chargement et la consultation des objets. L’exactitude des calculs de builds et une recette complète d’accessibilité restent à vérifier. Les illustrations distantes sont bloquées pendant les tests et ne sont donc pas validées.

## Sauvegarder et reprendre un build

« Exporter le build » télécharge un fichier JSON local contenant le nom, la classe, le niveau et les identifiants des objets équipés. « Importer un build » restaure ces informations depuis les données d’objets installées. L’import limite la taille à 20 ko et vérifie le format et la compatibilité des emplacements avant de modifier le build courant. Un fichier invalide laisse le build courant intact.

Le format v2 conserve aussi les bonus activés, les valeurs de runes par emplacement, l’activation des enchantements, la priorité élémentaire, le favori et la préférence de visibilité. Ces préférences restent locales. Les fichiers v1 sont acceptés avec des réglages par défaut et un message explicite. Les saisies d’enchantement sont des bonus nets manuels : elles s’ajoutent une seule fois aux statistiques lorsque le bouton Enchantements est activé et que l’emplacement est équipé, même si l’objet n’a pas d’effets. Un emplacement vide ne contribue pas. Ne recopiez pas les effets déjà inclus sur l’objet. Aucune conversion de rune ni règle du jeu n’est déduite ; les plafonds de saisie 10/20 sont des limites du prototype, pas des limites du jeu. Aucun partage en ligne n’est effectué. Les commandes de partage, de compte ou de communauté qui ne disposaient pas d’un parcours fonctionnel ont été retirées ou désactivées.

## Contrôles de l’interface

Depuis `frontend/`, installer le navigateur de test avec `npx playwright install chromium`. Construire avec `npm run build`, puis démarrer `npm run start -- --hostname 127.0.0.1 --port 18927`. Dans un deuxième terminal, lancer `npm run test:browser`. Pour un autre port, définir `TEST_URL` avec l’origine locale du serveur.

La recette vérifie les largeurs 390 et 1440 pixels, la recherche, l’affichage progressif des objets, la sélection de classe au clavier, le niveau, l’équipement et son retrait, l’export puis l’import et le rejet d’un fichier invalide. Elle contrôle également les erreurs JavaScript et les règles WCAG A/AA automatisables avec axe-core. Ces tests bloquent les requêtes vers les services externes, dont les illustrations distantes. Les images indisponibles utilisent un substitut accessible sans boucle de tentatives réseau. Une recette humaine avec lecteur d’écran reste à effectuer.

## Préparation de la version d’essai 0.1.1

La [notice de distribution source](frontend/DISTRIBUTION.md) décrit le lot frontend, sa préparation et sa recette après extraction. Cette préparation ne signifie pas qu’une release publique est disponible. La redistribution des données et icônes de jeu nécessite une clarification des droits avant publication. Le workflow de contrôle vérifie aussi les calculs couverts et les parcours navigateur sans API externe.
