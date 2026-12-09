"use client";

import { SetColorProps } from "@/types";

const SetColor: React.FC<SetColorProps> = ({
  images,
  cartProduct,
  handleColorSelect,
}) => {
  return (
    <div className="flex items-center gap-4">
      <span className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
        Finition :
      </span>
      <div className="flex items-center gap-2">
        {images.map((image) => {
          const isSelected = cartProduct.selectedImg.color === image.color;
          return (
            <button
              type="button"
              key={image.color}
              title={image.color}
              aria-label={`Choisir la finition ${image.color}`}
              onClick={() => handleColorSelect(image)}
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition cursor-pointer ${
                isSelected ? "border-[#2D5A43]" : "border-transparent hover:border-[#E5E7EB]"
              }`}
            >
              <span
                style={{ background: image.colorCode }}
                className="h-5 w-5 rounded-full border border-black/15"
              />
            </button>
          );
        })}
      </div>
      <span className="text-xs text-[#52525B]">
        {cartProduct.selectedImg.color}
      </span>
    </div>
  );
};

export default SetColor;
