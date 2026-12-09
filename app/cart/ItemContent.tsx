"use client";

import Link from "next/link";
import Image from "next/image";
import { CartProductType } from "../../types";
import { formatPrice } from "../../utils/formatPrice";
import { trancateText } from "../../utils/trancateText";
import SetQuantity from "../components/products/SetQuantity";
import { useCart } from "@/hooks/useCart";

interface ItemContentProps {
  item: CartProductType;
}

const ItemContent: React.FC<ItemContentProps> = ({ item }) => {
  const { handleRemoveProductFromCart, handleQtyIncrease, handleQtyDecrease } =
    useCart();

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 border-b border-[#E5E7EB] py-5 last:border-0 sm:grid-cols-[minmax(0,1fr)_100px_130px_100px] sm:gap-4">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <Link
          href={`/product/${item.id}`}
          className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F8F7F4] sm:h-24 sm:w-24"
        >
          <Image
            src={item.selectedImg.image}
            alt={item.name}
            fill
            sizes="96px"
            className="object-contain p-2"
          />
        </Link>
        <div className="flex min-w-0 flex-col items-start gap-1">
          <Link
            href={`/product/${item.id}`}
            className="line-clamp-2 text-sm font-semibold text-[#18181B] transition hover:text-[#2D5A43]"
          >
            {trancateText(item.name)}
          </Link>
          <span className="text-xs text-[#52525B]">
            {item.selectedImg.color}
          </span>
          <button
            type="button"
            className="mt-1 text-xs font-medium text-[#52525B] underline underline-offset-4 transition hover:text-rose-600"
            onClick={() => handleRemoveProductFromCart(item)}
          >
            Retirer
          </button>
        </div>
      </div>
      <span className="hidden text-center text-sm text-[#52525B] sm:block">
        {formatPrice(item.price)}
      </span>
      <div className="justify-self-end sm:justify-self-center">
        <SetQuantity
          cartCounter
          cartProduct={item}
          handleQtyIncrease={() => handleQtyIncrease(item)}
          handleQtyDecrease={() => handleQtyDecrease(item)}
        />
      </div>
      <div className="col-start-2 row-start-1 text-right text-sm font-semibold text-[#18181B] sm:col-auto sm:row-auto">
        <span className="block text-[10px] font-normal uppercase tracking-wide text-[#52525B] sm:hidden">
          Total
        </span>
        {formatPrice(item.price * item.quantity)}
      </div>
    </article>
  );
};

export default ItemContent;
