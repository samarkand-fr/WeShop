import getCurrentUser from "@/actions/getCurrentUser";
import { deleteCloudinaryAssets } from "@/libs/cloudinary";
import prisma from "@/libs/prismadb";
import { NextResponse } from "next/server";

interface IParams {
  id?: string;
}

export async function GET(
  _request: Request,
  { params }: { params: IParams }
) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: "Missing product id" }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        reviews: {
          include: { user: true },
          orderBy: { createdDate: "desc" },
        },
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("Product get error:", error);
    return NextResponse.json(
      { error: "Unable to fetch product" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: IParams }
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || currentUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }

    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: "Missing product id" }, { status: 400 });
    }

    const existing = await prisma.product.findUnique({
      where: { id },
      select: { id: true, images: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await prisma.product.delete({
      where: { id },
    });

    const publicIds = existing.images.map((img) => img.publicId);
    await deleteCloudinaryAssets(publicIds);

    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error("Product delete error:", error);
    return NextResponse.json(
      { error: "Unable to delete product" },
      { status: 500 }
    );
  }
}
