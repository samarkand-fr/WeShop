"use client";

import { CartProductType, SelectedImgType } from "@/types";
import Image from "next/image";

interface ProductImageProps {
  carteProduct: CartProductType;
  product: any;
  handleColorSelect: (value: SelectedImgType) => void;
}

const ProductImage: React.FC<ProductImageProps> = ({
  carteProduct,
  product,
  handleColorSelect,
}) => {
  return (
    <div className="flex flex-col-reverse gap-3 sm:grid sm:grid-cols-6 sm:gap-4">
      <div className="flex flex-row items-center justify-center gap-3 overflow-x-auto py-1 sm:flex-col sm:justify-start sm:overflow-visible">
        {product.images.map((image: SelectedImgType) => {
          const isSelected = carteProduct.selectedImg.color === image.color;
          return (
            <button
              type="button"
              key={image.color + image.image}
              onClick={() => handleColorSelect(image)}
              aria-label={`Voir la finition ${image.color}`}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white p-1 transition cursor-pointer sm:h-auto sm:w-full sm:aspect-square ${
                isSelected
                  ? "border-[#2D5A43]"
                  : "border-[#E5E7EB] hover:border-[#2D5A43]/40"
              }`}
            >
              <Image
                src={image.image}
                alt={image.color}
                fill
                sizes="80px"
                className="object-contain p-1"
              />
            </button>
          );
        })}
      </div>

      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white sm:col-span-5">
        <Image
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          src={carteProduct.selectedImg.image}
          alt={carteProduct.name}
          className="object-contain p-6"
          priority
        />
      </div>
    </div>
  );
};

export default ProductImage;
