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
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EEF4F0] text-[#2D5A43]">
          <MdShoppingBag size={36} />
        </div>
        <p className="mt-6 text-2xl font-semibold tracking-tight text-[#18181B]">
          Votre panier est vide
        </p>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[#52525B]">
          Vous n&apos;avez encore rien ajouté. Découvrez notre sélection d&apos;accessoires ergonomiques pour aménager votre espace de travail.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#2D5A43] px-7 text-sm font-semibold text-white transition hover:bg-[#234735]"
        >
          <MdArrowBack className="mr-2" /> Découvrir le catalogue
        </Link>
      </section>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2D5A43]">
          Votre sélection
        </p>
        <Heading title="Panier" />
        <p className="mt-2 text-sm text-[#52525B]">
          {cartProducts.length}{" "}
          {cartProducts.length === 1 ? "article prêt" : "articles prêts"} pour la commande
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-card">
          <div className="hidden grid-cols-[minmax(0,1fr)_100px_130px_100px] gap-4 border-b border-[#E5E7EB] bg-[#F8F7F4] px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-[#52525B] sm:grid">
            <span>Produit</span>
            <span className="text-center">Prix</span>
            <span className="text-center">Quantité</span>
            <span className="text-right">Total</span>
          </div>
          <div className="px-4 sm:px-6">
            {cartProducts.map((item) => (
              <ItemContent key={item.id + item.selectedImg.color} item={item} />
            ))}
          </div>
          <div className="flex justify-between border-t border-[#E5E7EB] px-5 py-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] transition hover:text-[#2D5A43]"
            >
              <MdArrowBack /> Continuer mes achats
            </Link>
            <button
              type="button"
              onClick={handleClearCart}
              className="text-sm font-medium text-[#52525B] underline underline-offset-4 transition hover:text-rose-600"
            >
              Vider le panier
            </button>
          </div>
        </section>

        <aside className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card lg:sticky lg:top-36">
          <h2 className="text-lg font-semibold text-[#18181B]">
            Récapitulatif
          </h2>
          <div className="mt-6 flex justify-between text-sm text-[#52525B]">
            <span>Sous-total</span>
            <span className="font-medium text-[#18181B]">
              {formatPrice(cartTotalAmount)}
            </span>
          </div>
          <div className="mt-4 flex justify-between text-sm text-[#52525B]">
            <span>Livraison</span>
            <span className="font-medium text-[#2D5A43]">
              Calculée à l&apos;étape suivante
            </span>
          </div>
          <div className="my-6 border-t border-dashed border-[#E5E7EB]" />
          <div className="flex items-end justify-between gap-3">
            <span className="font-semibold text-[#18181B]">Total estimé</span>
            <span className="text-2xl font-semibold tracking-tight text-[#18181B]">
              {formatPrice(cartTotalAmount)}
            </span>
          </div>
          <p className="mt-2 text-xs leading-5 text-[#52525B]">
            Taxes et adresse de livraison confirmées lors du paiement.
          </p>
          <div className="mt-6">
            <Button
              label={
                currentUser
                  ? "Passer la commande"
                  : "Se connecter pour commander"
              }
              onClick={() => router.push(currentUser ? "/checkout" : "/login")}
            />
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#52525B]">
            <MdLockOutline size={16} /> Paiement sécurisé par Stripe
          </div>
        </aside>
      </div>
    </main>
  );
};

export default CartClient;
