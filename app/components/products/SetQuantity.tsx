"use client";

import { CartProductType } from "@/types";

interface SetQtyProps {
  cartCounter?: boolean;
  cartProduct: CartProductType;
  handleQtyIncrease: () => void;
  handleQtyDecrease: () => void;
}

const btnStyles =
  "flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F8F7F4] text-sm font-medium text-[#18181B] transition hover:border-[#2D5A43] hover:text-[#2D5A43]";

const SetQuantity: React.FC<SetQtyProps> = ({
  cartCounter,
  cartProduct,
  handleQtyIncrease,
  handleQtyDecrease,
}) => {
  return (
    <div className="flex items-center gap-6">
      {!cartCounter && (
        <span className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
          Quantité :
        </span>
      )}
      <div className="flex items-center gap-3 text-sm">
        <button
          type="button"
          aria-label="Diminuer la quantité"
          className={btnStyles}
          onClick={handleQtyDecrease}
        >
          -
        </button>
        <span className="min-w-[1.5rem] text-center font-semibold text-[#18181B]">
          {cartProduct.quantity}
        </span>
        <button
          type="button"
          aria-label="Augmenter la quantité"
          className={btnStyles}
          onClick={handleQtyIncrease}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default SetQuantity;
