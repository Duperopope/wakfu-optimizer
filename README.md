# Wakfu Optimizer

Prototype de planification de builds Wakfu. L’interface active se trouve dans `frontend/` et utilise Next.js, React et TypeScript. Elle consulte les fichiers JSON locaux du dépôt. Le clone public ne contient pas `data/wakfuli/all_items.json`, attendu par l’API. Les copies versionnées sont dans `frontend/public/data/`. Il faut préparer les données locales avant de démarrer. Les calculs et les données nécessitent une validation avec la version actuelle du jeu.

Aucune release installable n’est publiée sur GitHub au contrôle du 15 décembre 2026. Le dépôt fournit du code source. Le lancement et les parcours fonctionnels de cette révision restent à vérifier.

## Préparer l’interface

Utiliser Node.js 22 et npm. Depuis un clone complet du dépôt, ouvrir un terminal dans `frontend/`. Préparer les fichiers JSON locaux, sans écraser un fichier existant, puis installer les dépendances et lancer le serveur.

```sh
node -e "const fs=require('node:fs');fs.mkdirSync('../data/wakfuli',{recursive:true});for(const name of fs.readdirSync('public/data').filter(n=>n.endsWith('.json'))){const target='../data/wakfuli/'+name;if(!fs.existsSync(target))fs.copyFileSync('public/data/'+name,target)}"
```

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Consulter `http://127.0.0.1:3000`. Le dossier `data/wakfuli/` doit rester au même niveau que `frontend/`. L’API de l’interface y lit les données, elle ne lit pas les copies de `frontend/public/data/`. Copier seulement `frontend/` ne suffit donc pas pour distribuer cette application.

## Construire une version locale

Depuis `frontend/`, exécuter les commandes suivantes.

```sh
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1
```

Le build utilise une police Google via Next.js et demande un accès réseau à ce service. Le serveur Next.js doit conserver l’accès au dossier voisin `data/wakfuli/`. Une publication statique de ce seul dossier ne fournit pas l’API de données.

## Organisation

- `frontend/` contient l’interface active et son API locale.
- `data/wakfuli/` contient les données consultées par cette interface.
- `engine/` contient le moteur Python historique, indépendant de l’interface active.
- `app.py` est l’ancienne interface NiceGUI et contient un chemin de poste Windows spécifique. Ce fichier ne constitue pas le démarrage du projet actuel.
- `wakfu-dev-extension-v5/` est un outil de développement historique. Il n’est pas requis pour consulter le planificateur.

Consulter [l’architecture](ARCHITECTURE.md) pour les détails techniques et [le profil de Samir Medjaher](https://duperopope.github.io/SamirMedjaher/) pour les autres projets.
