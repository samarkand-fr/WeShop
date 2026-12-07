import getCurrentUser from "@/actions/getCurrentUser";
import prisma from "@/libs/prismadb";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || currentUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      name,
      description,
      price,
      brand,
      category,
      inStock,
      images,
    } = body;

    const parsedPrice = Number(price);

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof description !== "string" ||
      typeof brand !== "string" ||
      typeof category !== "string" ||
      !category.trim() ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0 ||
      typeof inStock !== "boolean" ||
      !Array.isArray(images) ||
      images.length === 0
    ) {
      return NextResponse.json(
        { error: "Invalid product data" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name: name.trim(),
        description,
        price: parsedPrice,
        brand,
        category,
        inStock,
        images,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Product creation error:", error);

    return NextResponse.json(
      { error: "Unable to create product" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || currentUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { id, inStock } = body;

    if (typeof id !== "string" || !id.trim() || typeof inStock !== "boolean") {
      return NextResponse.json(
        { error: "Invalid product update data" },
        { status: 400 }
      );
    }

    const product = await prisma.product.update({
      where: { id },
      data: { inStock },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Product update error:", error);

    return NextResponse.json(
      { error: "Unable to update product" },
      { status: 500 }
    );
  }
}
