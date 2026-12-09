"use client";

import { Rating } from "@mui/material";
import { CartProductType, SelectedImgType } from "@/types";
import { useCallback, useEffect, useState } from "react";
import SetColor from "../../components/products/SetColor";
import SetQuantity from "../../components/products/SetQuantity";
import Button from "../../components/Button";
import ProductImage from "../../components/products/ProductImage";
import { useCart } from "@/hooks/useCart";
import { MdCheckCircle } from "react-icons/md";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/utils/formatPrice";

interface ProductDetailsProps {
  product: any;
}

type SpecTab = "posture" | "dimensions" | "materials";

const USAGE_LABELS: Record<string, string> = {
  TELETRAVAIL: "Télétravail",
  BUREAU: "Bureau",
  NOMADE: "Nomade",
};

const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const { handleAddProductToCart, cartProducts } = useCart();
  const [activeTab, setActiveTab] = useState<SpecTab>("posture");
  const [isProductInCart, setIsProductInCart] = useState(false);
  const [cartProduct, setCartProduct] = useState<CartProductType>({
    id: product.id,
    name: product.name,
    description: product.description,
    category: product.category,
    brand: product.brand,
    selectedImg: { ...product.images[0] },
    quantity: 1,
    price: product.price,
  });

  const router = useRouter();

  useEffect(() => {
    setIsProductInCart(false);
    if (cartProducts) {
      const existingIndex = cartProducts.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedImg?.color === cartProduct.selectedImg?.color
      );
      if (existingIndex > -1) {
        setIsProductInCart(true);
      }
    }
  }, [cartProducts, product.id, cartProduct.selectedImg?.color]);

  const productRating = product.reviews?.length
    ? product.reviews.reduce((acc: number, item: any) => item.rating + acc, 0) /
      product.reviews.length
    : 0;

  const handleColorSelect = useCallback((value: SelectedImgType) => {
    setCartProduct((prev) => ({ ...prev, selectedImg: value }));
  }, []);

  const handleQtyIncrease = useCallback(() => {
    setCartProduct((prev) =>
      prev.quantity >= 99 ? prev : { ...prev, quantity: prev.quantity + 1 }
    );
  }, []);

  const handleQtyDecrease = useCallback(() => {
    setCartProduct((prev) =>
      prev.quantity <= 1 ? prev : { ...prev, quantity: prev.quantity - 1 }
    );
  }, []);

  const specs = product.ergonomicSpecs;

  return (
    <div className="grid grid-cols-1 gap-10 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-soft md:grid-cols-2 md:p-10">
      <div className="rounded-2xl bg-[#F8F7F4] p-4">
        <ProductImage
          carteProduct={cartProduct}
          product={product}
          handleColorSelect={handleColorSelect}
        />
      </div>

      <div className="flex flex-col gap-4 text-sm text-[#52525B]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#EEF4F0] px-3 py-1 text-xs font-semibold text-[#2D5A43]">
            {product.category}
          </span>
          <span className="text-xs font-medium text-[#52525B]">
            Marque : {product.brand}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl">
          {product.name}
        </h1>

        <div className="flex items-center justify-between gap-4">
          <div className="text-2xl font-bold text-[#18181B]">
            {formatPrice(product.price)}
          </div>
          <div className="flex items-center gap-2">
            <Rating value={productRating} readOnly size="small" precision={0.5} />
            <span className="text-xs text-[#52525B]">
              ({product.reviews?.length || 0} avis)
            </span>
          </div>
        </div>

        <p className="leading-relaxed text-[#52525B]">{product.description}</p>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              product.inStock
                ? "bg-[#EEF4F0] text-[#2D5A43]"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                product.inStock ? "bg-[#2D5A43]" : "bg-rose-500"
              }`}
            />
            {product.inStock ? "En stock — Expédition 24/48h" : "Rupture de stock"}
          </span>
        </div>

        {specs && (
          <div className="mt-2 rounded-2xl border border-[#E5E7EB] bg-[#F8F7F4] p-4">
            <div className="mb-3 flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-2">
              <button
                type="button"
                onClick={() => setActiveTab("posture")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "posture"
                    ? "bg-[#2D5A43] text-white"
                    : "text-[#52525B] hover:bg-white"
                }`}
              >
                Bénéfices posture
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("dimensions")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "dimensions"
                    ? "bg-[#2D5A43] text-white"
                    : "text-[#52525B] hover:bg-white"
                }`}
              >
                Dimensions &amp; Compatibilité
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("materials")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "materials"
                    ? "bg-[#2D5A43] text-white"
                    : "text-[#52525B] hover:bg-white"
                }`}
              >
                Matériaux &amp; Garantie
              </button>
            </div>

            {activeTab === "posture" && (
              <div className="space-y-2 text-xs text-[#18181B]">
                <p>
                  <span className="font-semibold text-[#52525B]">Usages recommandés : </span>
                  {specs.usage?.length
                    ? specs.usage.map((u: string) => USAGE_LABELS[u] ?? u).join(", ")
                    : "Télétravail & Bureau"}
                </p>
                {specs.tiltAngleMaxDeg !== null && specs.tiltAngleMaxDeg !== undefined && (
                  <p>
                    <span className="font-semibold text-[#52525B]">Inclinaison : </span>
                    {specs.tiltAngleMinDeg ?? 0}° à {specs.tiltAngleMaxDeg}° pour réduire les tensions cervicales et des poignets.
                  </p>
                )}
              </div>
            )}

            {activeTab === "dimensions" && (
              <div className="grid grid-cols-1 gap-2 text-xs text-[#18181B] sm:grid-cols-2">
                {specs.vesaCompatibility?.length > 0 && (
                  <div>
                    <span className="font-semibold text-[#52525B]">VESA : </span>
                    {specs.vesaCompatibility.join(", ")}
                  </div>
                )}
                {specs.maxLoadKg && (
                  <div>
                    <span className="font-semibold text-[#52525B]">Charge max : </span>
                    {specs.maxLoadKg} kg
                  </div>
                )}
                {specs.adjustableHeightMaxCm && (
                  <div>
                    <span className="font-semibold text-[#52525B]">Hauteur réglable : </span>
                    {specs.adjustableHeightMinCm ?? 0} – {specs.adjustableHeightMaxCm} cm
                  </div>
                )}
              </div>
            )}

            {activeTab === "materials" && (
              <div className="space-y-2 text-xs text-[#18181B]">
                {specs.materials?.length > 0 && (
                  <p>
                    <span className="font-semibold text-[#52525B]">Matériaux : </span>
                    {specs.materials.join(", ")}
                  </p>
                )}
                {specs.warrantyYears && (
                  <p>
                    <span className="font-semibold text-[#52525B]">Garantie fabricant : </span>
                    {specs.warrantyYears} ans
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        <hr className="border-[#E5E7EB]" />

        <SetColor
          cartProduct={cartProduct}
          images={product.images}
          handleColorSelect={handleColorSelect}
        />

        {isProductInCart ? (
          <div className="space-y-3 pt-2">
            <p className="flex items-center gap-2 text-sm font-medium text-[#2D5A43]">
              <MdCheckCircle size={20} />
              <span>Produit ajouté au panier</span>
            </p>
            <div className="max-w-[300px]">
              <Button
                label="Voir mon panier"
                outline
                onClick={() => router.push("/cart")}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4 pt-1">
            <SetQuantity
              cartProduct={cartProduct}
              handleQtyIncrease={handleQtyIncrease}
              handleQtyDecrease={handleQtyDecrease}
            />
            <div className="max-w-[320px]">
              <Button
                label={product.inStock ? "Ajouter au panier" : "Indisponible"}
                disabled={!product.inStock}
                onClick={() => handleAddProductToCart(cartProduct)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
