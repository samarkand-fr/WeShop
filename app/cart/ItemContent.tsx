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
  const { handleRemoveProductFromCart, handleQtyIncrease, handleQtyDecrease } = useCart();

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 border-b border-slate-100 py-5 last:border-0 sm:grid-cols-[minmax(0,1fr)_100px_130px_100px] sm:gap-4">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <Link href={`/product/${item.id}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-50 sm:h-24 sm:w-24">
          <Image src={item.selectedImg.image} alt={item.name} fill sizes="96px" className="object-contain p-2" />
        </Link>
        <div className="flex min-w-0 flex-col items-start gap-1">
          <Link href={`/product/${item.id}`} className="line-clamp-2 text-sm font-semibold text-slate-900 transition hover:text-pink-600">
            {trancateText(item.name)}
          </Link>
          <span className="text-xs text-slate-500">{item.selectedImg.color}</span>
          <button type="button" className="mt-1 text-xs font-medium text-slate-400 underline underline-offset-4 transition hover:text-rose-600" onClick={() => handleRemoveProductFromCart(item)}>
            Remove
          </button>
        </div>
      </div>
      <span className="hidden text-center text-sm text-slate-600 sm:block">{formatPrice(item.price)}</span>
      <div className="justify-self-end sm:justify-self-center">
        <SetQuantity cartCounter cartProduct={item} handleQtyIncrease={() => handleQtyIncrease(item)} handleQtyDecrease={() => handleQtyDecrease(item)} />
      </div>
      <div className="col-start-2 row-start-1 text-right text-sm font-semibold text-slate-950 sm:col-auto sm:row-auto">
        <span className="block text-[10px] font-normal uppercase tracking-wide text-slate-400 sm:hidden">Total</span>
        {formatPrice(item.price * item.quantity)}
      </div>
    </article>
  );
};

export default ItemContent;
