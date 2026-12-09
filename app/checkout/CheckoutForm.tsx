"use client";

import { useCart } from "@/hooks/useCart";
import {
  AddressElement,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { formatPrice } from "../../utils/formatPrice";
import toast from "react-hot-toast";
import Heading from "../components/Heading";

interface CheckoutFormProps {
  clientSecret: string;
  handleSetPaymentSuccess: (value: boolean) => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({
  clientSecret,
  handleSetPaymentSuccess,
}) => {
  const { cartTotalAmount, handleClearCart, handleSetPaymentIntent } =
    useCart();
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (stripe && clientSecret) handleSetPaymentSuccess(false);
  }, [stripe, clientSecret, handleSetPaymentSuccess]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!stripe || !elements || isLoading) return;

    setIsLoading(true);
    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/checkout`,
        },
        redirect: "if_required",
      });

      if (error) {
        toast.error(error.message ?? "Votre paiement n'a pas pu être validé");
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        toast.success("Paiement effectué avec succès");
        handleClearCart();
        handleSetPaymentIntent(null);
        handleSetPaymentSuccess(true);
      } else if (paymentIntent?.status === "processing") {
        toast("Votre paiement est en cours de traitement.");
      } else {
        toast.error("Le paiement n'a pas été finalisé. Veuillez réessayer.");
      }
    } catch (error) {
      console.error("Payment confirmation failed:", error);
      toast.error("Une erreur inattendue est survenue lors du paiement");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} id="payment-form" className="space-y-6">
      <div className="mb-4">
        <Heading title="Finaliser votre commande" />
      </div>

      <section className="rounded-2xl border border-[#E5E7EB] bg-[#F8F7F4] p-4">
        <h2 className="mb-3 text-sm font-semibold text-[#18181B]">
          Adresse de livraison
        </h2>
        <AddressElement
          options={{
            mode: "shipping",
            allowedCountries: ["FR", "BE", "CH", "LU", "CA", "US"],
          }}
        />
      </section>

      <section className="rounded-2xl border border-[#E5E7EB] bg-[#F8F7F4] p-4">
        <h2 className="mb-3 text-sm font-semibold text-[#18181B]">
          Informations de paiement
        </h2>
        <PaymentElement id="payment-element" options={{ layout: "tabs" }} />
      </section>

      <div className="py-2 text-center text-2xl font-bold text-[#18181B] sm:text-3xl">
        Total : {formatPrice(cartTotalAmount)}
      </div>

      <button
        type="submit"
        disabled={isLoading || !stripe || !elements}
        className="w-full rounded-xl bg-[#2D5A43] px-5 py-3.5 font-semibold text-white transition hover:bg-[#234735] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Traitement du paiement..." : "Payer maintenant"}
      </button>
    </form>
  );
};

export default CheckoutForm;
