# Checklist & Tests d'Intégration Backend (WeShop Ergonomie)

## 1. Seed MongoDB
```bash
npx tsx prisma/seed.ts
```
- Vérifier dans MongoDB Atlas / Compass que 6 catégories (`Category`) et 10 produits (`Product`) avec `ergonomicSpecs` sont créés.

---

## 2. Création produit + Upload / Suppression Cloudinary
1. **Upload image (Admin)** :
   - `POST /api/upload` avec un `FormData` contenant `file` (JPEG/PNG/WebP < 10 Mo).
   - **Attendu** : `201 Created` avec `{ "url": "https://res.cloudinary.com/...", "publicId": "weshop/products/..." }`.
2. **Création produit (Admin)** :
   - `POST /api/product` avec `images: [{ color, colorCode, image: url, publicId }]` et `ergonomicSpecs`.
   - **Attendu** : `201 Created` et produit persisté avec `stockCount`.
3. **Suppression produit (Admin)** :
   - `DELETE /api/product/<id>`.
   - **Attendu** : `200 OK` (`{ deleted: true, id }`) et suppression de l'asset sur Cloudinary via `publicId`.

---

## 3. Calcul panier côté serveur & Création PaymentIntent Stripe
1. Envoyer `POST /api/create-payment-intent` (utilisateur authentifié) avec :
   ```json
   {
     "items": [
       { "id": "<PRODUCT_ID>", "quantity": 2, "price": 0.01, "selectedImg": { "color": "Noir Mat" } }
     ]
   }
   ```
2. **Attendu** :
   - Le prix falsifié (`0.01`) est **ignoré**.
   - Le montant du `PaymentIntent` Stripe et de la commande `Order` (`status: "pending"`) est égal à `2 * product.price * 100` (en centimes).
   - Si `quantity` > stock ou `inStock: false` → `409 Conflict`.

---

## 4. Simulation du Webhook Stripe (Signature + Idempotence + Stock)
1. Lancer le CLI Stripe en local :
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe-webhooks
   ```
2. Déclencher un paiement réussi :
   ```bash
   stripe trigger payment_intent.succeeded
   ```
   *(ou finaliser le paiement depuis `/checkout` avec la carte de test `4242 4242 4242 4242`)*.
3. **Attendu** :
   - Signature vérifiée via `stripe.webhooks.constructEvent`.
   - `Order.status` passe de `"pending"` à `"complete"`.
   - `Product.stockCount` est décrémenté de `item.quantity` (et `inStock` passe à `false` si `stockCount <= 0`).
   - **Test d'idempotence** : rejouer le même événement `payment_intent.succeeded` → `updatedCount: 0`, le stock n'est **pas** décrémenté une seconde fois.
