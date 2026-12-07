"use client";

import { useCart } from "@/hooks/useCart";
import Link from "next/link";
import { MdArrowBack, MdLockOutline, MdShoppingBag } from "react-icons/md";
import Heading from "../components/Heading";
import Button from "../components/Button";
import ItemContent from "./ItemContent";
import { formatPrice } from "../../utils/formatPrice";
import { SafeUser } from "@/types";
import { useRouter } from "next/navigation";

interface CartClientProps {
  currentUser: SafeUser | null | undefined;
}

const CartClient: React.FC<CartClientProps> = ({ currentUser }) => {
  const { cartProducts, handleClearCart, cartTotalAmount } = useCart();
  const router = useRouter();

  if (!cartProducts || cartProducts.length === 0) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pink-50 text-pink-500">
          <MdShoppingBag size={36} />
        </div>
        <p className="mt-6 text-2xl font-semibold tracking-tight text-slate-950">Your cart is waiting</p>
        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Looks like you haven&apos;t added anything yet. Explore the collection and find something you&apos;ll love.</p>
        <Link href="/" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-slate-950 px-7 text-sm font-semibold text-white transition hover:bg-pink-600">
          <MdArrowBack className="mr-2" /> Start shopping
        </Link>
      </section>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-600">Your selection</p>
        <Heading title="Shopping cart" />
        <p className="mt-2 text-sm text-slate-500">{cartProducts.length} {cartProducts.length === 1 ? "item" : "items"} ready for checkout</p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="hidden grid-cols-[minmax(0,1fr)_100px_130px_100px] gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:grid">
            <span>Product</span><span className="text-center">Price</span><span className="text-center">Quantity</span><span className="text-right">Total</span>
          </div>
          <div className="px-4 sm:px-6">
            {cartProducts.map((item) => <ItemContent key={item.id + item.selectedImg.color} item={item} />)}
          </div>
          <div className="flex justify-between border-t border-slate-100 px-5 py-4 sm:px-6">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-pink-600">
              <MdArrowBack /> Continue shopping
            </Link>
            <button type="button" onClick={handleClearCart} className="text-sm font-medium text-slate-400 underline underline-offset-4 transition hover:text-rose-600">
              Clear cart
            </button>
          </div>
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-36">
          <h2 className="text-lg font-semibold text-slate-950">Order summary</h2>
          <div className="mt-6 flex justify-between text-sm text-slate-500">
            <span>Subtotal</span><span className="font-medium text-slate-900">{formatPrice(cartTotalAmount)}</span>
          </div>
          <div className="mt-4 flex justify-between text-sm text-slate-500">
            <span>Shipping</span><span className="font-medium text-emerald-600">Calculated at checkout</span>
          </div>
          <div className="my-6 border-t border-dashed border-slate-200" />
          <div className="flex items-end justify-between gap-3">
            <span className="font-semibold text-slate-950">Estimated total</span>
            <span className="text-2xl font-semibold tracking-tight text-slate-950">{formatPrice(cartTotalAmount)}</span>
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-400">Taxes and delivery details are confirmed during checkout.</p>
          <div className="mt-6">
            <Button
              label={currentUser ? "Continue to checkout" : "Login to checkout"}
              onClick={() => router.push(currentUser ? "/checkout" : "/login")}
            />
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
            <MdLockOutline size={16} /> Secure checkout powered by Stripe
          </div>
        </aside>
      </div>
    </main>
  );
};

export default CartClient;
