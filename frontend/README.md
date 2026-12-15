# Interface Wakfu Optimizer

Cette application Next.js constitue l’interface active du projet. Les instructions de préparation, de lancement et de distribution sont dans [le README principal](../README.md).

Lancer les commandes npm depuis ce dossier. Conserver `public/data/`, qui contient les données versionnées utilisées au premier lancement. Un fichier présent dans `../data/wakfuli/` est prioritaire. Le repli vers `public/data/` intervient seulement si le fichier local est absent.

La construction de production et le parcours de recherche ont été vérifiés avec `npm run build` puis `npm run start`. Les polices utilisent uniquement la pile système. Voir le README principal pour les limites de validation.

## Reproduire le contrôle des données

Utiliser une copie fraîche du dépôt sans données personnalisées dans `data/wakfuli/`. Après compilation, lancer `npm run start -- --hostname 127.0.0.1 --port 35481`. Dans un deuxième terminal, depuis `frontend/`, lancer `node --test tests/data.test.mjs`. Le test compare les données servies à celles du dépôt et vérifie les erreurs de requête. Le contrôle automatique ne déploie aucun service.

La recette mobile et clavier se lance avec `npm run test:browser` sur un serveur de production local au port 18927. `TEST_URL` permet de changer cette adresse. Les détails et les limites de sauvegarde sont documentés dans le README principal.

Le format de sauvegarde v2 préserve aussi les réglages de bonus et de runes. Les anciens fichiers v1 sont repris avec des valeurs par défaut explicites. Les valeurs sont des bonus nets manuels, ajoutés une seule fois si Enchantements est activé et l’emplacement équipé. Aucune conversion ni règle de rune n’est calculée ; voir la notice de distribution.
