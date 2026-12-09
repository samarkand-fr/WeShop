import prisma from "@/libs/prismadb";
import { Prisma, UsageContext } from "@prisma/client";

export interface IProductsParams {
  category?: string | null;
  searchTerm?: string | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  inStock?: boolean | null;
  vesa?: string | null;
  minLoadKg?: number | null;
  minHeightCm?: number | null;
  material?: string | null;
  usage?: UsageContext | null;
  sortBy?: "price_asc" | "price_desc" | "newest" | null;
}

export default async function getProducts(params: IProductsParams = {}) {
  try {
    const {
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
    } = params;

    const normalizedSearch = searchTerm?.trim();
    const where: Prisma.ProductWhereInput = {};

    if (category && category !== "All" && category !== "Tout") {
      where.category = category;
    }

    if (typeof inStock === "boolean") {
      where.inStock = inStock;
    }

    if (typeof minPrice === "number" || typeof maxPrice === "number") {
      where.price = {
        ...(typeof minPrice === "number" ? { gte: minPrice } : {}),
        ...(typeof maxPrice === "number" ? { lte: maxPrice } : {}),
      };
    }

    if (normalizedSearch) {
      where.OR = [
        { name: { contains: normalizedSearch, mode: "insensitive" } },
        { description: { contains: normalizedSearch, mode: "insensitive" } },
        { category: { contains: normalizedSearch, mode: "insensitive" } },
        { brand: { contains: normalizedSearch, mode: "insensitive" } },
      ];
    }

    const specFilters: Prisma.ErgonomicSpecsWhereInput = {};
    if (vesa) {
      specFilters.vesaCompatibility = { has: vesa };
    }
    if (typeof minLoadKg === "number") {
      specFilters.maxLoadKg = { gte: minLoadKg };
    }
    if (typeof minHeightCm === "number") {
      specFilters.adjustableHeightMaxCm = { gte: minHeightCm };
    }
    if (material) {
      specFilters.materials = { has: material };
    }
    if (usage) {
      specFilters.usage = { has: usage };
    }

    if (Object.keys(specFilters).length > 0) {
      where.ergonomicSpecs = { is: specFilters };
    }

    const orderBy: Prisma.ProductOrderByWithRelationInput | undefined =
      sortBy === "price_asc"
        ? { price: "asc" }
        : sortBy === "price_desc"
          ? { price: "desc" }
          : sortBy === "newest"
            ? { createdAt: "desc" }
            : undefined;

    const products = await prisma.product.findMany({
      where,
      ...(orderBy ? { orderBy } : {}),
      include: {
        reviews: {
          include: { user: true },
          orderBy: { createdDate: "desc" },
        },
      },
    });

    return products;
  } catch (error) {
    console.error("Error in getProducts:", error);
    throw new Error("An error occurred while fetching products.");
  }
}
