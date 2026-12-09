
import { buffer } from "micro";
import { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe";
import prisma from "@/libs/prismadb";

export const config = {
  api: {
    bodyParser: false,
  },
};

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, { apiVersion: "2023-10-16" })
  : null;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).send("Method not allowed");
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return res.status(503).send("Stripe webhook is not configured");
  }

  const signature = req.headers["stripe-signature"];

  if (!signature || Array.isArray(signature)) {
    return res.status(400).send("Missing or invalid Stripe signature");
  }

  let event: Stripe.Event;

  try {
    const payload = await buffer(req);

    event = stripe.webhooks.constructEvent(
      payload,
      signature,
      webhookSecret
    );
  } catch (error) {
    console.error("Stripe signature verification failed:", error);
    return res.status(400).send("Invalid webhook signature");
  }

  try {
    switch (event.type) {
   case "payment_intent.succeeded": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;

        console.log("Stripe payment succeeded:", paymentIntent.id);

        const order = await prisma.order.findUnique({
          where: { paymentIntentId: paymentIntent.id },
          select: {
            id: true,
            userId: true,
            amount: true,
            currency: true,
            status: true,
            products: true,
          },
        });

        if (!order) {
          console.warn(
            "No order found for PaymentIntent (skipping to return 200):",
            paymentIntent.id
          );
          break;
        }

        const expectedAmount =
          order.amount > 0 && order.amount < 100 && Number.isInteger(order.amount)
            ? order.amount
            : order.amount;

        const metadataUserId = paymentIntent.metadata?.userId ?? "";
        const isUserMatch = !order.userId || metadataUserId === order.userId;

        if (
          paymentIntent.status !== "succeeded" ||
          paymentIntent.amount_received !== expectedAmount ||
          paymentIntent.currency.toLowerCase() !== order.currency.toLowerCase() ||
          !isUserMatch
        ) {
          console.error("Payment verification mismatch:", {
            paymentIntentId: paymentIntent.id,
            stripeStatus: paymentIntent.status,
            stripeAmount: paymentIntent.amount_received,
            orderAmount: order.amount,
            stripeCurrency: paymentIntent.currency,
            orderCurrency: order.currency,
            metadataUserId: paymentIntent.metadata?.userId,
            orderUserId: order.userId,
          });

          throw new Error("Payment verification mismatch");
        }

        const result = await prisma.order.updateMany({
          where: {
            paymentIntentId: paymentIntent.id,
            status: { in: ["pending", "failed"] },
          },
          data: {
            status: "complete",
          },
        });

        console.log("Order status updated:", {
          orderId: order.id,
          updatedCount: result.count,
        });

        if (result.count === 1 && Array.isArray(order.products)) {
          await Promise.all(
            order.products.map(async (item) => {
              if (!item?.id || typeof item.quantity !== "number") return;

              const existingProduct = await prisma.product.findUnique({
                where: { id: item.id },
                select: { id: true, stockCount: true },
              });

              if (!existingProduct) return;

              const currentStock = existingProduct.stockCount ?? 10;
              const nextStock = Math.max(0, currentStock - item.quantity);

              await prisma.product.update({
                where: { id: existingProduct.id },
                data: {
                  stockCount: nextStock,
                  inStock: nextStock > 0,
                },
              });
            })
          );
        }

        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;

        await prisma.order.updateMany({
          where: {
            paymentIntentId: paymentIntent.id,
            status: "pending",
          },
          data: { status: "failed" },
        });

        break;
      }

      default:
        console.log("Unhandled Stripe event:", event.type);
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error("Stripe webhook processing error:", error);

    return res.status(500).send("Webhook processing failed");
  }
}
