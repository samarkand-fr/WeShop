import getCurrentUser from "@/actions/getCurrentUser";
import getProducts from "@/actions/getProducts";
import { deleteCloudinaryAssets } from "@/libs/cloudinary";
import prisma from "@/libs/prismadb";
import { UsageContext } from "@prisma/client";
import { NextResponse } from "next/server";

const VALID_USAGES = new Set<string>(["TELETRAVAIL", "BUREAU", "NOMADE"]);

function parseOptionalNumber(value: string | null): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const searchTerm = searchParams.get("searchTerm");
    const minPrice = parseOptionalNumber(searchParams.get("minPrice"));
    const maxPrice = parseOptionalNumber(searchParams.get("maxPrice"));
    const inStockParam = searchParams.get("inStock");
    const inStock =
      inStockParam === "true" ? true : inStockParam === "false" ? false : null;
    const vesa = searchParams.get("vesa");
    const minLoadKg = parseOptionalNumber(searchParams.get("minLoadKg"));
    const minHeightCm = parseOptionalNumber(searchParams.get("minHeightCm"));
    const material = searchParams.get("material");
    const usageParam = searchParams.get("usage");
    const usage =
      usageParam && VALID_USAGES.has(usageParam)
        ? (usageParam as UsageContext)
        : null;
    const sortParam = searchParams.get("sortBy");
    const sortBy =
      sortParam === "price_asc" || sortParam === "price_desc" || sortParam === "newest"
        ? sortParam
        : null;

    const products = await getProducts({
      category,
      searchTerm,
      minPrice,
      maxPrice,
      inStock,
      vesa,
      minLoadKg,
      minHeightCm,
      material,
      usage,
      sortBy,
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Product fetch error:", error);
    return NextResponse.json(
      { error: "Unable to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || currentUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }

    const body = await request.json();
    const {
      name,
      slug,
      sku,
      description,
      price,
      brand,
      category,
      categoryId,
      inStock,
      stockCount,
      images,
      ergonomicSpecs,
    } = body;

    const parsedPrice = Number(price);
    const parsedStockCount =
      typeof stockCount === "number" && Number.isInteger(stockCount) && stockCount >= 0
        ? stockCount
        : inStock
          ? 10
          : 0;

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
        ...(typeof slug === "string" && slug.trim() ? { slug: slug.trim() } : {}),
        ...(typeof sku === "string" && sku.trim() ? { sku: sku.trim() } : {}),
        description,
        price: parsedPrice,
        brand,
        category,
        ...(typeof categoryId === "string" && categoryId.trim()
          ? { categoryId: categoryId.trim() }
          : {}),
        inStock,
        stockCount: parsedStockCount,
        images,
        ...(ergonomicSpecs ? { ergonomicSpecs } : {}),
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
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }

    const body = await request.json();
    const { id, inStock, stockCount, price, images, ergonomicSpecs } = body;

    if (typeof id !== "string" || !id.trim()) {
      return NextResponse.json(
        { error: "Invalid product id" },
        { status: 400 }
      );
    }

    const existing = await prisma.product.findUnique({
      where: { id },
      select: { images: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const data: Record<string, unknown> = {};
    if (typeof inStock === "boolean") data.inStock = inStock;
    if (typeof stockCount === "number" && Number.isInteger(stockCount) && stockCount >= 0) {
      data.stockCount = stockCount;
      if (typeof inStock !== "boolean") {
        data.inStock = stockCount > 0;
      }
    }
    if (typeof price === "number" && Number.isFinite(price) && price > 0) {
      data.price = price;
    }
    if (ergonomicSpecs !== undefined) {
      data.ergonomicSpecs = ergonomicSpecs;
    }
    if (Array.isArray(images) && images.length > 0) {
      data.images = images;
      const newPublicIds = new Set(
        images
          .map((img: { publicId?: string | null }) => img?.publicId)
          .filter((pid): pid is string => Boolean(pid))
      );
      const removedPublicIds = existing.images
        .map((img) => img.publicId)
        .filter(
          (pid): pid is string =>
            typeof pid === "string" && pid.length > 0 && !newPublicIds.has(pid)
        );

      await deleteCloudinaryAssets(removedPublicIds);
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { error: "No valid fields to update" },
        { status: 400 }
      );
    }

    const product = await prisma.product.update({
      where: { id },
      data,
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
