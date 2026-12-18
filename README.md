# Boutique en ligne de la coopérative

Catalogue → panier → commande envoyée sur WhatsApp. Projet Scrum du module Gestion de Projet Informatique (ENSA Oujda, 2026/2027) : Next.js + Vercel, suivi dans Jira.

**Product Goal :** permettre à une coopérative locale de l'Oriental de vendre son huile d'olive et son artisanat en ligne : le client parcourt le catalogue, remplit son panier et envoie sa commande en un clic sur WhatsApp.

## Liens
| Quoi | Lien |
|---|---|
| Site de démo (Vercel) | https://boutique-cooperative.vercel.app/ |
| Tableau Scrum (Jira) | https://scrumgroupe12.atlassian.net |
| Product Goal et Definition of Done | Jira → espace Coopérative → onglet Docs |

## Équipe
| Membre | Rôle |
|---|---|
| Younes BOUAZZAOUI | Product Owner + Developer |
| Yasmine LARRACH | Scrum Master (Sprints 1 et 2) + Developer |
| Ilias AMRANI | Developer — repo et mise en ligne |
| Maroua OURIEMCHI | Developer — tests et lien WhatsApp |

## Lancer en local
```bash
npm install
cp .env.example .env.local   # mettre le vrai numéro WhatsApp
npm run dev                  # http://localhost:3000
```

## Où coder chaque story (Sprint 1)
La clé Jira de chaque story est visible dans le backlog (ex. COOP-12). Dans le code, les emplacements sont marqués `TODO US-x`, où x est le numéro de la story dans l'ordre du backlog.

| Story | Fichier(s) |
|---|---|
| US-1 Liste des produits | `app/page.js`, `components/ProductCard.js` |
| US-2 Fiche produit | `app/produits/[id]/page.js` |
| US-3 Ajout au panier | `app/produits/[id]/page.js`, `context/CartContext.js` |
| US-4 Modifier le panier | `app/panier/page.js`, `context/CartContext.js` |
| US-5 Infos client | `app/commande/page.js` |
| US-6 Envoi WhatsApp | `app/commande/page.js`, `lib/whatsapp.js` |

Les produits sont dans `data/products.json`.

## Règles Git (obligatoires pour que Jira affiche notre travail)
Jira relie GitHub à un ticket **uniquement** grâce à sa clé `COOP-XX`.

1. Une branche par story, qui commence par la clé Jira : `COOP-12-ajout-panier`
2. Chaque commit commence par la clé : `COOP-12 ajoute le bouton Ajouter au panier`
3. Pull Request vers `main`, titre qui commence par la clé : `COOP-12 Ajout au panier`
4. La PR est relue et approuvée par un autre membre (le modèle de PR contient la Definition of Done)
5. Jamais de push direct sur `main` : la branche est protégée
6. Chaque PR a une preview Vercel : Maroua la teste avant le merge

## Gérer les produits (gérant, sans code) — COOP-19
Les produits viennent d'une **Google Sheet** publiée en CSV. Le site la relit toutes les 60 secondes.

1. Créer une Google Sheet et importer `docs/modele-google-sheet-produits.csv` (Fichier → Importer).
2. Colonnes : `id` (sans espace ni accent, ex. `miel-thym`), `name`, `price` (en DH), `category` (`huile`, `artisanat`…), `origin`, `weight`, `description`, `image` (lien d'une photo, un lien de partage Google Drive en accès « Tous les utilisateurs disposant du lien » marche aussi ; vide → « Photo à venir »), `stock` (`oui` ou `non`), `visible` (**`oui` pour afficher le produit** ; vide ou `non` = masqué : on peut préparer une ligne sans qu'elle apparaisse).
3. Fichier → Partager → **Publier sur le Web** → la feuille → format **CSV** → copier le lien.
4. Dans Vercel : Settings → Environment Variables → `PRODUCTS_CSV_URL` = ce lien, puis Redeploy.
5. **Accès protégé** : seul le gérant a le droit de **modifier** la Sheet (partage Google : personne d'autre en éditeur). Le lien publié en CSV est en lecture seule : un client ne peut rien changer.

Sans `PRODUCTS_CSV_URL` (en local par exemple), le site utilise `data/products.json`.

## Mettre un produit en avant — COOP-38

Sur l’onglet des produits, ajouter une colonne `vedette` après `visible` (K dans le modèle).
Écrire `oui` pour afficher le badge « Coup de cœur » et placer le produit en tête du catalogue.
Écrire `non` ou laisser la cellule vide pour retirer la mise en avant. La colonne est facultative.

Seuls les produits visibles peuvent apparaître. Le tri par défaut garde l’ordre des lignes dans chaque groupe.
Les tris par prix et par nouveauté restent prioritaires. Les filtres et la recherche restent actifs.
La mise à jour suit le même délai de cache que les autres colonnes.

## Suivi des commandes (gérant) — COOP-32
Chaque commande (`CMD-…`) et pré-commande (`PRE-…`) est ajoutée automatiquement à l'onglet **« Commandes »** de la Google Sheet « Gestion - Coopérative », avec le statut **« À confirmer »**.

1. Dans la Sheet : Extensions → Apps Script → coller `docs/apps-script-commandes.gs`, changer `SECRET`, enregistrer.
2. Exécuter une fois la fonction `installer` (crée l'onglet, les en-têtes et la liste déroulante du statut).
3. Déployer → Nouveau déploiement → Application Web (Exécuter en tant que : Moi, Accès : Tout le monde) → copier l'URL `/exec`.
4. Dans Vercel : `ORDERS_WEBHOOK_URL` = cette URL, `ORDERS_SECRET` = le même mot que `SECRET`, puis Redeploy.

**Statut :** le site enregistre la commande quand elle est *préparée* ; il ne peut pas savoir si le client a appuyé sur « Envoyer » dans WhatsApp. Quand le message arrive, le gérant retrouve la référence dans l'onglet et passe le statut à **Confirmée**, puis **Livrée** (ou **Annulée**).

L'onglet « Commandes » contient des données clients : il ne doit **jamais** être publié sur le Web (seul l'onglet catalogue l'est).

## Mise en ligne
Vercel est relié au repo : chaque merge sur `main` redéploie automatiquement le site de démo.
Variable d'environnement définie dans Vercel : `NEXT_PUBLIC_WHATSAPP_NUMBER` (numéro qui reçoit les commandes de démo).

## Documentation Scrum
Captures Jira, burndown et comptes rendus de réunions : dossier `docs/`.
