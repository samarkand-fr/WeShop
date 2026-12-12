# WeShop — Ergonomic E-Commerce Platform

![WeShop Logo](./public/Weshop.png)

**WeShop** is a modern e-commerce platform focused on ergonomic products for remote work and office comfort.

The platform provides a complete shopping experience, including product management, user authentication, shopping carts, secure Stripe payments, and order management.

> **Project status:** Under Development

---

## Features

- **Next.js 14:** Modern React framework with server-side rendering.
- **TypeScript:** Type-safe application development.
- **MongoDB:** Database for products, users, orders, reviews, and shopping carts.
- **Prisma:** Database ORM and query management.
- **NextAuth.js:** User authentication with email/password and Google OAuth.
- **Stripe:** Secure payment processing and webhook integration.
- **Cloudinary:** Product image storage and management.
- **Tailwind CSS:** Responsive and customizable UI styling.
- **Admin Dashboard:** Product, customer, order, and revenue management.

## Product Categories

WeShop focuses on ergonomic work-from-home products, including:

- Monitor arms (VESA)
- Laptop stands and risers
- Vertical ergonomic mice
- Split ergonomic keyboards
- Wrist rests
- Asymmetric desk lighting

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | Frontend and backend |
| TypeScript | Programming language |
| MongoDB | Database |
| Prisma | Database ORM |
| NextAuth.js | Authentication |
| Stripe | Payment processing |
| Cloudinary | Image hosting |
| Tailwind CSS | Styling |

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/samarkand-fr/WeShop.git
cd WeShop
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

Add the required environment variables:

```env
# Database
DATABASE_URL="your-mongodb-connection-string"

# Authentication
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Stripe
STRIPE_SECRET_KEY="sk_test_your-secret-key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your-publishable-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"
```

**Important:**
- Never commit your `.env` file or expose private API keys.
- Use Stripe test keys during local development.
- Use the correct MongoDB connection string and database.
- Configure Google OAuth credentials in Google Cloud Console.
- Configure Cloudinary credentials in your Cloudinary dashboard.

### 4. Generate the Prisma Client

```bash
npx prisma generate
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Stripe Payment Configuration

WeShop uses Stripe PaymentIntents and webhooks to process payments and update order statuses.

### Local development

Stripe CLI must forward Stripe events to the local Next.js webhook endpoint.

**Terminal 1 — Start Stripe CLI**

From the project root, run:

```bash
STRIPE_KEY=$(node -e '
const fs = require("fs");
const line = fs.readFileSync(".env", "utf8")
  .split(/\r?\n/)
  .find(l => /^\s*STRIPE_SECRET_KEY\s*=/.test(l));

if (!line) process.exit(1);

console.log(line.replace(/^\s*STRIPE_SECRET_KEY\s*=\s*/, "")
  .trim()
  .replace(/^["\x27]|["\x27]$/g, ""));
')

stripe --api-key "$STRIPE_KEY" listen \
  --forward-to localhost:3000/api/stripe-webhooks \
  --events payment_intent.succeeded,payment_intent.payment_failed
```

Stripe CLI will display a webhook signing secret beginning with `whsec_`.

Copy this value into your `.env` file:

```env
STRIPE_WEBHOOK_SECRET="whsec_your-current-cli-secret"
```

**Terminal 2 — Start Next.js**

```bash
npm run dev
```

Keep both terminals running during local payment testing.

### Important: Restarting the application

When restarting local development:

1. Start Stripe CLI using the command above.
2. Check the `whsec_` secret displayed by Stripe CLI.
3. If it has changed, update `STRIPE_WEBHOOK_SECRET` in `.env`.
4. Restart Next.js so it loads the updated environment variable.
5. Keep Stripe CLI running while testing payments.

The Stripe CLI listener and the Next.js server must both be active for local webhook delivery.

### Production configuration

For production deployments, configure a permanent webhook endpoint in the Stripe Dashboard.

Use your deployed application URL:

```text
https://your-domain.com/api/stripe-webhooks
```

Subscribe to:

- `payment_intent.succeeded`
- `payment_intent.payment_failed`

Use the production endpoint's signing secret in the deployment environment variables.

**Do not use the local Stripe CLI webhook secret in production.**

---

## Application Usage

### Product Management

Administrators can:

- Add new products.
- Update product information and prices.
- Upload product images to Cloudinary.
- Delete products and associated images.

### User Authentication

Users can:

- Register with email and password.
- Sign in with Google.
- Access their accounts and orders.

### Shopping and Checkout

Customers can:

- Browse ergonomic products.
- Add products to their shopping cart.
- Manage quantities.
- Complete secure payments using Stripe.

### Order Management

The application supports:

- Payment status tracking.
- Order history.
- Delivery status management.
- Automatic order updates after successful Stripe payments.

### Admin Dashboard

Administrators can monitor:

- Revenue from completed orders.
- Total orders.
- Product inventory.
- Registered customers.
- Pending payments.
- Sales statistics.

---

## Project Structure

```text
WeShop/
├── actions/
├── app/
│   ├── admin/
│   ├── api/
│   ├── cart/
│   ├── checkout/
│   ├── orders/
│   └── product/
├── components/
├── libs/
├── pages/
│   └── api/
│       ├── auth/
│       └── stripe-webhooks.ts
├── prisma/
│   └── schema.prisma
├── public/
├── types/
├── utils/
├── .env
├── package.json
└── README.md
```

---

## Development Notes

- The project is actively under development.
- Do not commit environment files or API secrets.
- Test Stripe payments in test mode before using live payments.
- Verify webhook delivery when testing checkout locally.
- Run TypeScript checks before committing changes:

```bash
npx tsc --noEmit
```

---

## Deployment

The application can be deployed on platforms such as Render.

Before deploying:

- Configure all required environment variables.
- Set the production MongoDB connection string.
- Configure Stripe production credentials.
- Register the production webhook endpoint in Stripe.
- Configure Cloudinary credentials.
- Verify the production build.

---

## Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Run the TypeScript checks.
5. Submit a pull request.

---

**Happy coding!** 🚀

**WeShop — Better comfort. Better work.**