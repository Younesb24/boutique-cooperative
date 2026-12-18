# Coopérative de l'Oriental · boutique en ligne

Une boutique en ligne pour une coopérative locale de l'Oriental (huile d'olive, miel, épices, artisanat). Le client parcourt le catalogue, remplit son panier et envoie sa commande en un clic sur WhatsApp. Le gérant gère tout depuis une Google Sheet, sans écrire une ligne de code.

Projet Scrum du module **Gestion de Projet Informatique** · ENSA Oujda · MGSI · A.U. 2026/2027 · sujet n°12.

| | |
|---|---|
| Site en ligne | https://boutique-cooperative.vercel.app/ |
| Affiche QR code (stand) | https://boutique-cooperative.vercel.app/qr-code |
| Tableau Scrum (Jira) | https://scrumgroupe12.atlassian.net (espace Coopérative) |
| Code | ce dépôt, branche `main` protégée |

> **Product Goal** — Permettre à une coopérative locale de l'Oriental de vendre son huile d'olive et son artisanat en ligne : le client parcourt le catalogue, remplit son panier et envoie sa commande en un clic sur WhatsApp.

---

## Sommaire

1. [Le produit](#1-le-produit)
2. [L'équipe](#2-léquipe)
3. [Comment nous avons appliqué Scrum](#3-comment-nous-avons-appliqué-scrum)
4. [Les trois sprints](#4-les-trois-sprints)
5. [Ce que nous avons appris et ajusté](#5-ce-que-nous-avons-appris-et-ajusté)
6. [Architecture technique](#6-architecture-technique)
7. [Guide du gérant](#7-guide-du-gérant)
8. [Lancer le projet en local](#8-lancer-le-projet-en-local)
9. [Règles Git de l'équipe](#9-règles-git-de-léquipe)

---

## 1. Le produit

### Le problème
Une petite coopérative vend surtout sur place et par téléphone. Elle n'a ni budget pour une boutique e-commerce classique, ni personne pour la maintenir, et ses clients ne paient pas en ligne. En revanche, tout le monde utilise WhatsApp.

### Notre réponse
Un site simple et rapide sur téléphone, où la commande se termine dans une conversation WhatsApp avec la coopérative. Pas de paiement en ligne, pas de compte client, pas de base de données à administrer : le catalogue est une Google Sheet que le gérant sait déjà utiliser.

### Parcours client
1. **Découvrir** : catalogue avec photos, filtres par catégorie (Huiles, Miel, Épices, Artisanat), recherche tolérante (accents, apostrophes, « 500ml » ou « 500 ml »), tri par prix ou nouveautés, « Voir plus » par lots de 16.
2. **Choisir** : fiche produit (photo, origine, poids ou contenance, stock), suggestions « Vous aimerez aussi », partage du produit sur WhatsApp.
3. **Commander** : ajout au panier depuis la carte ou la fiche, panier conservé dans le navigateur, formulaire court (nom, téléphone, ville), puis message WhatsApp prérempli avec une référence de commande `CMD-…`.
4. **Produit en rupture** : précommande avec une référence `PRE-…`.
5. **Contacter** : coordonnées et bouton WhatsApp dans le pied de page, page « À propos » de la coopérative, et une [affiche QR code](https://boutique-cooperative.vercel.app/qr-code) pour ouvrir la boutique depuis un téléphone.

### Parcours gérant
- Ajoute, modifie, masque un produit ou le passe en rupture **dans la Google Sheet** ; le site se met à jour en moins d'une minute.
- Met des produits en avant avec la colonne `vedette` (badge « Coup de cœur », en tête du catalogue).
- Retrouve chaque commande et précommande dans l'onglet **Commandes**, avec un statut (À confirmer → Confirmée → Livrée / Annulée) et un tableau de bord.

---

## 2. L'équipe

| Membre | Rôle Scrum | Contributions principales |
|---|---|---|
| **Younes BOUAZZAOUI** | Product Owner + Developer | Product Goal, backlog et priorisation, critères d'acceptation et briefs graphiques, revue de chaque PR, Google Sheet produits, suivi des commandes (Apps Script), tri, « Voir plus », finitions mobile |
| **Yasmine LARRACH** | Scrum Master + Developer | Animation des événements Scrum, formulaire client, gestion du stock, ajout au panier depuis le catalogue, carte cliquable, en-tête et logo, bandeau « Le terroir de l'Oriental » |
| **Ilias AMRANI** | Developer · dépôt et mise en ligne | Dépôt GitHub et déploiement Vercel, catalogue et panier, panier persistant, panier vidé après commande, pied de page, coups de cœur |
| **Maroua OURIEMCHI** | Developer · tests et WhatsApp | Envoi de la commande WhatsApp, recherche, numéro de commande, page « À propos », fiche produit, partage WhatsApp, QR code, tests des previews |

---

## 3. Comment nous avons appliqué Scrum

### Le cadre
- **3 sprints** du 30 novembre au 20 décembre 2026, puis la Sprint Review finale sous forme de stand (*Review Bazaar*).
- **Jira** pour le Product Backlog, les Sprint Backlogs, le tableau et les burndowns. Chaque user story a une clé `COOP-XX`.
- **GitHub + Vercel** pour l'incrément : chaque story devient une branche, une Pull Request, une preview en ligne, puis un merge dans `main` qui met à jour le site.

### Les artefacts

| Artefact | Chez nous |
|---|---|
| **Product Backlog** | Toutes les user stories dans Jira, rédigées « En tant que… je veux… afin de… », ordonnées par le PO selon la valeur pour la coopérative |
| **Product Goal** | Défini au départ, rappelé en haut de ce README et dans Jira (onglet Docs) |
| **Sprint Backlog** | Les stories choisies en Sprint Planning, suivies dans le tableau Jira (À faire → En cours → Revue → Terminé) |
| **Incrément** | Le site en ligne : à chaque merge, Vercel redéploie automatiquement `main` |
| **Definition of Done** | Intégrée au modèle de Pull Request : une story n'est « Done » que si toutes les cases sont cochées (voir ci-dessous) |

### Les événements

| Événement | Comment nous l'avons tenu |
|---|---|
| **Sprint Planning** | Au début de chaque sprint (le premier le 29 novembre) : objectif du sprint, choix et estimation des stories, répartition |
| **Daily Scrum** | En ligne, chaque soir de 23 h 30 à minuit : fait hier, prévu aujourd'hui, blocages |
| **Sprint Review** | Démonstration de l'incrément sur le site en ligne, retours du PO, ajout des nouvelles idées au backlog |
| **Sprint Retrospective** | Ce qui a marché, ce qui a bloqué, une ou deux actions concrètes pour le sprint suivant (voir [section 5](#5-ce-que-nous-avons-appris-et-ajusté)) |

### La Definition of Done
Chaque Pull Request contient cette liste. Le PO ne fusionne qu'une fois tout coché :

- [x] Le PO a vérifié que ça fait ce qui était demandé
- [x] Code relu par un autre membre
- [x] Testé par quelqu'un d'autre que l'auteur, sans bug bloquant
- [x] Marche sur téléphone et sur ordinateur
- [x] En ligne sur le site de démo (preview Vercel vérifiée)
- [x] Ticket passé en « Done » dans Jira

### Le lien Jira ↔ GitHub
La clé `COOP-XX` dans le nom de branche, le commit et le titre de PR relie automatiquement le code au ticket : depuis Jira, on voit la branche, les commits et l'état de la PR de chaque story. C'est ce qui rend notre avancement traçable de bout en bout.

### En chiffres
- **29 Pull Requests fusionnées** dans `main`, toutes relues par un autre membre (branche `main` protégée : PR + 1 approbation obligatoires).
- **Une preview Vercel par PR**, testée avant chaque merge.
- **Aucun push direct sur `main`** après le code de départ : tout est passé par une PR.

---

## 4. Les trois sprints

Les stories ci-dessous sont classées selon la date de leur merge dans `main`.

### Sprint 1 · 30 nov. → 6 déc. · Le parcours minimal de bout en bout
Objectif : qu'un client puisse déjà commander, même simplement.

| Story | Contenu |
|---|---|
| COOP-9 | README, modèle de PR avec la Definition of Done, règles Git |
| COOP-11, 12, 13, 24 | Liste des produits, fiche produit, ajout et modification du panier |
| COOP-14 | Formulaire client avec validation |
| COOP-15 | Envoi de la commande sur WhatsApp |
| COOP-25 | Photos des produits |

### Sprint 2 · 7 → 13 déc. · Le gérant autonome, le client qui trouve vite
Objectif : sortir le catalogue du code et rendre la boutique utilisable avec un vrai catalogue.

| Story | Contenu |
|---|---|
| COOP-19 | Produits gérés dans une Google Sheet (colonnes `stock`, `visible`) |
| COOP-16 | Filtre par catégorie |
| COOP-17 | Recherche par nom |
| COOP-21 | Référence de commande courte et datée |
| COOP-20 | Gestion du stock et précommande |
| COOP-18 | Panier conservé dans le navigateur et vérifié avec le catalogue |
| COOP-26 | Ajout au panier directement depuis le catalogue |
| COOP-34 | Page « À propos » de la coopérative |

### Sprint 3 · 14 → 20 déc. · Confiance, finitions et suivi
Objectif : une boutique crédible et soignée, et un gérant qui suit ses commandes.

| Story | Contenu |
|---|---|
| COOP-31 | Panier vidé après l'envoi de la commande |
| COOP-39 | Carte produit entièrement cliquable |
| COOP-32 | Suivi des commandes dans la Sheet + tableau de bord du gérant |
| COOP-34 | Aperçu « À propos » sur l'accueil |
| COOP-27 | Fiche produit repensée (photo, disposition, mobile) |
| COOP-33 | Suggestions « Vous aimerez aussi » |
| COOP-37 | Tri par prix et nouveautés |
| COOP-41 | Bouton « Voir plus » (16 produits par lot) |
| COOP-22 | Nouvelle identité : en-tête, logo, barre de recherche élargie |
| COOP-29 | Bandeau « Le terroir de l'Oriental », décor zellige, finitions panier et mobile |
| COOP-36 | Partage d'un produit sur WhatsApp |
| COOP-30 | Pied de page avec coordonnées et contact WhatsApp |
| COOP-38 | Produits « Coup de cœur » mis en avant |
| COOP-35 | [Affiche QR code](https://boutique-cooperative.vercel.app/qr-code) de la boutique pour le stand |

---

## 5. Ce que nous avons appris et ajusté

Scrum, c'est inspecter et adapter. Voici les ajustements réels que nous avons faits en cours de route :

- **Le plan a changé, et c'est normal.** Prévu en 2 sprints, le projet en a finalement compté 3 : nous avons raccourci le Sprint 2 pour livrer plus tôt un incrément utilisable, puis consacré le Sprint 3 au reste du backlog et aux finitions.
- **Une régression nous a appris à partir de `main` à jour.** Un fichier envoyé depuis une ancienne copie locale a écrasé du travail déjà fusionné (la grille mobile a perdu ses 2 colonnes). Corrigé dans la PR suivante, puis action d'équipe : toujours créer sa branche depuis `main` à jour, et relire l'onglet *Files changed* avant de fusionner.
- **Deux stories sur les mêmes fichiers = conflit.** Nous mettons désormais la branche à jour (*Update branch*) avant le merge et nous évitons de faire travailler deux personnes en même temps sur le même composant.
- **Des critères d'acceptation visuels.** Pour les stories de design (en-tête, bandeau), le PO a rédigé des briefs avec maquettes, couleurs et tailles : moins d'allers-retours, une revue plus rapide.
- **La case « téléphone » de la DoD, prise au sérieux.** Certains défauts n'apparaissaient que sur iPhone (images floues, logo) et passaient inaperçus sur ordinateur. Nous testons désormais chaque preview sur un vrai téléphone, pas seulement en réduisant la fenêtre.

---

## 6. Architecture technique

```mermaid
flowchart LR
    G[Gérant] -- modifie --> S[(Google Sheet<br/>onglet Produits)]
    S -- CSV publié --> API[Next.js<br/>/api/products]
    API --> Site[Boutique<br/>Vercel]
    C[Client] --> Site
    Site -- message prérempli --> W[WhatsApp<br/>de la coopérative]
    Site -- /api/orders --> AS[Apps Script]
    AS --> O[(Onglet Commandes<br/>+ tableau de bord)]
    G -- suit les statuts --> O
```

| Choix | Pourquoi |
|---|---|
| **Next.js 16 (App Router) + CSS Modules** | Rapide sur mobile, un seul projet pour les pages et l'API |
| **Vercel** | Déploiement automatique à chaque merge, une preview par PR pour les tests |
| **Google Sheet comme catalogue** | Le gérant l'utilise déjà ; aucun back-office à développer ni à héberger |
| **WhatsApp pour la commande** | Canal déjà utilisé par la coopérative et ses clients ; pas de paiement en ligne à sécuriser |
| **Apps Script pour les commandes** | Chaque commande arrive dans la Sheet du gérant, protégée par un secret |
| **`data/products.json` en secours** | Le site fonctionne même sans Sheet (en local ou si Google ne répond pas) |

### Structure du dépôt
```
app/            pages : catalogue, produits/[id], panier, commande, precommande/[id], a-propos, qr-code
app/api/        products (lecture du catalogue) · orders (envoi vers Apps Script)
components/     en-tête, pied de page, cartes, filtres, panier, bouton d'ajout…
context/        CartContext : panier partagé et conservé dans le navigateur
lib/            products.js (lecture de la Sheet) · whatsapp.js · orders.js · fonts.js
data/           products.json (catalogue de secours)
docs/           modèle de Sheet, script des commandes, documentation Scrum
public/         logo, photos, décor
```

---

## 7. Guide du gérant

### Gérer les produits (COOP-19, COOP-38)
1. Importer `docs/modele-google-sheet-produits.csv` dans une Google Sheet (Fichier → Importer).
2. Colonnes :

| Colonne | Valeur |
|---|---|
| `id` | identifiant sans espace ni accent, ex. `miel-thym` |
| `name`, `price` (DH), `origin`, `weight`, `description` | informations affichées |
| `category` | `huile`, `miel`, `epices` ou `artisanat` |
| `image` | lien d'une photo (un lien de partage Google Drive public fonctionne) ; vide → « Photo à venir » |
| `stock` | `oui` ou `non` (rupture → précommande) |
| `visible` | `oui` pour afficher le produit ; vide ou `non` = masqué |
| `vedette` | `oui` pour le badge « Coup de cœur » et la tête du catalogue (facultatif) |

3. Fichier → Partager → **Publier sur le Web** → **uniquement l'onglet Produits** → format CSV → copier le lien.
4. Vercel → Settings → Environment Variables → `PRODUCTS_CSV_URL` = ce lien → Redeploy.

Seul le gérant a les droits de modification sur la Sheet ; le lien CSV publié est en lecture seule.

### Suivre les commandes (COOP-32)
1. Dans la Sheet : Extensions → Apps Script → coller `docs/apps-script-commandes.gs`, remplacer `SECRET`, enregistrer.
2. Exécuter une fois la fonction `installer` (crée l'onglet, les en-têtes, la liste des statuts).
3. Déployer → Application Web (Exécuter en tant que : Moi, Accès : Tout le monde) → copier l'URL `/exec`.
4. Vercel : `ORDERS_WEBHOOK_URL` = cette URL et `ORDERS_SECRET` = le même mot que `SECRET` (type Secret), puis Redeploy.

Le site enregistre la commande quand elle est préparée ; il ne peut pas savoir si le client a appuyé sur « Envoyer » dans WhatsApp. À la réception du message, le gérant passe le statut à **Confirmée**, puis **Livrée** (ou **Annulée**).

> ⚠️ L'onglet **Commandes** contient des données clients : il ne doit **jamais** être publié sur le Web.

---

## 8. Lancer le projet en local

```bash
npm install
cp .env.example .env.local   # renseigner le numéro WhatsApp
npm run dev                  # http://localhost:3000
```

| Variable | Rôle | Obligatoire |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro qui reçoit les commandes (format international, sans + ni espaces) | Oui |
| `PRODUCTS_CSV_URL` | Lien CSV publié de la Sheet produits | Non (sinon `data/products.json`) |
| `ORDERS_WEBHOOK_URL`, `ORDERS_SECRET` | Enregistrement des commandes dans la Sheet | Non |

---

## 9. Règles Git de l'équipe

Jira relie GitHub à un ticket **uniquement** grâce à sa clé `COOP-XX`.

1. Une branche par story, créée depuis `main` à jour, qui commence par la clé : `COOP-30-pied-de-page`
2. Chaque commit commence par la clé : `COOP-30 ajoute le pied de page et le contact WhatsApp`
3. Pull Request vers `main`, titre qui commence par la clé, description issue du modèle (Definition of Done)
4. Relue et approuvée par un autre membre ; la preview Vercel est testée avant le merge
5. Jamais de push direct sur `main` : la branche est protégée
