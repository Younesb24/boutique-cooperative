# Boutique en ligne de la coopérative

Catalogue → panier → commande envoyée sur WhatsApp. Projet Scrum : Next.js + Vercel, suivi dans Jira.

## Équipe
| Membre | Rôle |
|---|---|
| Younes BOUAZZAOUI | Product Owner + Developer |
| Yasmine LARRACH | Scrum Master + Developer |
| Ilias AMRANI | Developer — repo et mise en ligne |
| Maroua OURIEMCHI | Developer — tests et lien WhatsApp |

## Lancer en local
```bash
npm install
cp .env.example .env.local   # mettre le vrai numéro WhatsApp
npm run dev                  # http://localhost:3000
```

## Où coder chaque story (Sprint 1)
| Story | Fichier(s) |
|---|---|
| US-1 Liste des produits | `app/page.js`, `components/ProductCard.js` |
| US-2 Fiche produit | `app/produits/[id]/page.js` |
| US-3 Ajout au panier | `app/produits/[id]/page.js`, `context/CartContext.js` |
| US-4 Modifier le panier | `app/panier/page.js`, `context/CartContext.js` |
| US-5 Infos client | `app/commande/page.js` |
| US-6 Envoi WhatsApp | `app/commande/page.js`, `lib/whatsapp.js` |

Les produits sont dans `data/products.json`. Chaque emplacement à coder est marqué `TODO US-x`.

## Règles Git
1. Une branche par story : `feature/US-3-ajout-panier`
2. Pull Request vers `main`, relue par un autre membre (le template contient la Definition of Done)
3. Jamais de push direct sur `main`
4. Chaque PR a une preview Vercel : la vérifier avant de merger

## Mise en ligne
Vercel est relié au repo : chaque merge sur `main` redéploie le site de démo automatiquement.
Variable d'environnement à définir dans Vercel : `NEXT_PUBLIC_WHATSAPP_NUMBER`.

## Documentation Scrum
Captures Jira, burndown et comptes rendus de réunions : dossier `docs/`.
