"use client";

import { useCart } from "@/hooks/useCart";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import CheckoutForm from "./CheckoutForm";
import Button from "../components/Button";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ""
);

const CheckoutClient = () => {
  const {
    cartProducts,
    paymentIntent,
    handleSetPaymentIntent,
    handleClearCart,
  } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const redirectedClientSecret = new URLSearchParams(
      window.location.search
    ).get("payment_intent_client_secret");
    if (!redirectedClientSecret) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    const verifyRedirectedPayment = async () => {
      try {
        const stripe = await stripePromise;
        if (!stripe)
          throw new Error("Impossible de se connecter au prestataire de paiement");

        const { paymentIntent: returnedIntent, error: stripeError } =
          await stripe.retrievePaymentIntent(redirectedClientSecret);

        if (cancelled) return;
        if (stripeError) {
          throw new Error(
            stripeError.message ?? "Impossible de vérifier votre paiement"
          );
        }

        if (returnedIntent?.status === "succeeded") {
          handleClearCart();
          handleSetPaymentIntent(null);
          setPaymentSuccess(true);
          toast.success("Paiement effectué avec succès");
        } else if (returnedIntent?.status === "processing") {
          setPaymentProcessing(true);
          toast("Votre paiement est en cours de traitement.");
        } else {
          setError("Le paiement n'a pas abouti. Veuillez réessayer.");
        }
      } catch (verificationError) {
        if (cancelled) return;
        const message =
          verificationError instanceof Error
            ? verificationError.message
            : "Impossible de vérifier votre paiement";
        setError(message);
        toast.error(message);
      } finally {
        if (!cancelled) {
          setLoading(false);
          window.history.replaceState(
            {},
            document.title,
            window.location.pathname
          );
        }
      }
    };

    verifyRedirectedPayment();
    return () => {
      cancelled = true;
    };
  }, [handleClearCart, handleSetPaymentIntent]);

  useEffect(() => {
    if (
      new URLSearchParams(window.location.search).has(
        "payment_intent_client_secret"
      )
    )
      return;
    if (!cartProducts?.length) {
      setClientSecret("");
      return;
    }

    const controller = new AbortController();

    const initializeCheckout = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/create-payment-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            items: cartProducts,
            payment_intent_id: paymentIntent,
          }),
        });

        if (response.status === 401) {
          router.push("/login");
          return;
        }

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data?.error ?? "Impossible d'initialiser le paiement");
        }
        if (!data?.paymentIntent?.client_secret || !data?.paymentIntent?.id) {
          throw new Error("Réponse invalide du prestataire de paiement");
        }

        setClientSecret(data.paymentIntent.client_secret);
        handleSetPaymentIntent(data.paymentIntent.id);
      } catch (checkoutError) {
        if (controller.signal.aborted) return;
        console.error("Checkout initialization failed:", checkoutError);
        const message =
          checkoutError instanceof Error
            ? checkoutError.message
            : "Une erreur est survenue lors de la préparation du paiement";
        setError(message);
        toast.error(message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    initializeCheckout();
    return () => controller.abort();
  }, [cartProducts, paymentIntent, handleSetPaymentIntent, router, retryKey]);

  const options = {
    clientSecret,
    locale: "fr" as const,
    appearance: {
      theme: "stripe" as const,
      labels: "floating" as const,
      variables: {
        colorPrimary: "#2D5A43",
        borderRadius: "12px",
      },
    },
  };

  const handleSetPaymentSuccess = useCallback((value: boolean) => {
    setPaymentSuccess(value);
  }, []);

  return (
    <div className="w-full">
      {clientSecret && cartProducts?.length ? (
        <Elements options={options} stripe={stripePromise}>
          <CheckoutForm
            clientSecret={clientSecret}
            handleSetPaymentSuccess={handleSetPaymentSuccess}
          />
        </Elements>
      ) : null}

      {loading && (
        <p role="status" className="py-8 text-center text-[#52525B]">
          Préparation du paiement sécurisé...
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="space-y-3 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-center text-rose-700"
        >
          <p className="text-sm font-medium">{error}</p>
          <Button
            label="Réessayer"
            onClick={() => {
              setError(null);
              setClientSecret("");
              setRetryKey((value) => value + 1);
            }}
          />
        </div>
      )}

      {!loading &&
        !error &&
        !cartProducts?.length &&
        !paymentSuccess &&
        !paymentProcessing && (
          <div className="space-y-4 py-10 text-center">
            <p className="text-[#52525B]">Votre panier est vide.</p>
            <Button label="Découvrir le catalogue" onClick={() => router.push("/")} />
          </div>
        )}

      {paymentProcessing && !paymentSuccess && (
        <div className="flex flex-col items-center gap-4 py-8">
          <p className="text-center font-semibold text-[#C27849]">
            Votre paiement est en cours de traitement. Vous pourrez consulter le statut de votre commande d&apos;ici quelques instants.
          </p>
          <div className="w-full max-w-[260px]">
            <Button
              label="Voir mes commandes"
              onClick={() => router.push("/orders")}
            />
          </div>
        </div>
      )}

      {paymentSuccess && (
        <div className="flex flex-col items-center gap-4 py-8">
          <p className="text-center text-lg font-semibold text-[#2D5A43]">
            Paiement confirmé. Merci pour votre commande !
          </p>
          <div className="w-full max-w-[260px]">
            <Button
              label="Voir mes commandes"
              onClick={() => router.push("/orders")}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutClient;
