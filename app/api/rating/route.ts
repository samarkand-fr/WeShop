
import getCurrentUser from "@/actions/getCurrentUser";
import prisma from "@/libs/prismadb";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: "Veuillez vous connecter pour publier un avis." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const productId = body?.productId;
    const rating = Number(body?.rating);
    const comment =
      typeof body?.comment === "string" ? body.comment.trim() : "";

    if (
      typeof productId !== "string" ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5 ||
      !comment ||
      comment.length > 1000
    ) {
      return NextResponse.json(
        {
          error:
            "Veuillez sélectionner une note de 1 à 5 et rédiger un commentaire valide.",
        },
        { status: 400 }
      );
    }

    // Vérifier que le produit existe.
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Produit introuvable." },
        { status: 404 }
      );
    }

    // Vérifier que le client possède une commande payée et livrée
    // contenant ce produit.
    const deliveredOrders = await prisma.order.findMany({
      where: {
        userId: currentUser.id,
        status: "complete",
        deliveryStatus: "delivered",
      },
      select: {
        products: true,
      },
    });

    const hasReceivedProduct = deliveredOrders.some((order) =>
      order.products.some((item) => item.id === productId)
    );

    if (!hasReceivedProduct) {
      return NextResponse.json(
        {
          error:
            "Vous pourrez publier un avis uniquement après la livraison de ce produit.",
        },
        { status: 403 }
      );
    }

    // Empêcher plusieurs avis du même client pour le même produit.
    const existingReview = await prisma.review.findFirst({
      where: {
        productId,
        userId: currentUser.id,
      },
      select: { id: true },
    });

    if (existingReview) {
      return NextResponse.json(
        { error: "Vous avez déjà publié un avis pour ce produit." },
        { status: 409 }
      );
    }

    // Enregistrer l'avis.
    const review = await prisma.review.create({
      data: {
        comment,
        rating,
        productId,
        userId: currentUser.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    console.error("Unable to submit product review:", error);

    return NextResponse.json(
      { error: "Impossible d'enregistrer votre avis pour le moment." },
      { status: 500 }
    );
  }
}
