
"use client";

import Button from "@/app/components/Button";
import Heading from "@/app/components/Heading";
import { SafeUser } from "@/types";
import { Rating } from "@mui/material";
import { Order, Product, Review } from "@prisma/client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface AddRatingProps {
  product: Product & { reviews: Review[] };
  user: (SafeUser & { orders: Order[] }) | null | undefined;
}

const AddRating: React.FC<AddRatingProps> = ({ product, user }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [ratingValue, setRatingValue] = useState<number>(0);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: { comment: "", rating: 0 },
  });

  if (!product) return null;

  // Vérifier si l'utilisateur a déjà publié un avis.
  const userReview = user
    ? product.reviews.some((review) => review.userId === user.id)
    : false;

  // Vérifier si le produit figure dans une commande payée et livrée.
  // Toutes les commandes sont examinées, y compris les anciennes.
  const hasReceivedProduct = user
    ? (user.orders ?? []).some(
        (order) =>
          order.status === "complete" &&
          order.deliveryStatus === "delivered" &&
          order.products.some((item) => item.id === product.id)
      )
    : false;

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const rating = Number(data.rating || ratingValue);
    const comment = String(data.comment ?? "").trim();

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      toast.error("Veuillez sélectionner une note entre 1 et 5 étoiles.");
      return;
    }

    if (!comment) {
      toast.error("Veuillez rédiger un commentaire.");
      return;
    }

    setIsLoading(true);

    try {
      await axios.post("/api/rating", {
        productId: product.id,
        rating,
        comment,
      });

      toast.success("Merci ! Votre avis a été publié.");
      setRatingValue(0);
      reset();
      router.refresh();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.error ??
          "Impossible d'enregistrer votre avis"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Visiteur non connecté.
  if (!user) {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card">
        <Heading title="Partagez votre expérience" />
        <p className="mt-2 text-sm text-[#52525B]">
          Connectez-vous pour noter cet accessoire et aider les autres
          télétravailleurs.
        </p>
        <div className="mt-4 max-w-[220px]">
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center rounded-xl border border-[#2D5A43] bg-[#2D5A43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#234735]"
          >
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  // Avis déjà publié.
  if (userReview) {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-[#EEF4F0] p-5 text-sm font-medium text-[#2D5A43]">
        Vous avez déjà publié un avis pour cet article. Merci pour votre retour !
      </div>
    );
  }

  // Connecté, mais aucun achat livré de ce produit.
  if (!hasReceivedProduct) {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-card">
        <Heading title="Évaluer ce produit" />
        <p className="mt-2 text-sm leading-6 text-[#52525B]">
          Vous pourrez publier un avis après avoir acheté et reçu ce produit.
        </p>
      </div>
    );
  }

  // Client ayant reçu le produit : afficher le formulaire.
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card">
      <Heading title="Évaluer ce produit" />

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-[#52525B]">
          Votre note :
        </span>
        <Rating
          value={ratingValue}
          onChange={(_, newValue) => {
            const val = newValue ?? 0;
            setRatingValue(val);
            setValue("rating", val, {
              shouldTouch: true,
              shouldDirty: true,
              shouldValidate: true,
            });
          }}
        />
      </div>

      <div>
        <label
          htmlFor="comment"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#52525B]"
        >
          Votre commentaire
        </label>

        <textarea
          id="comment"
          rows={3}
          disabled={isLoading}
          placeholder="Confort d'utilisation, stabilité, matériaux, impact sur votre posture..."
          {...register("comment", { required: true })}
          className={`w-full rounded-xl border bg-[#F8F7F4] p-3 text-sm text-[#18181B] outline-none transition placeholder:text-[#52525B]/60 focus:border-[#2D5A43] focus:bg-white ${
            errors.comment ? "border-rose-400" : "border-[#E5E7EB]"
          }`}
        />
      </div>

      <div className="max-w-[260px]">
        <Button
          label={isLoading ? "Envoi en cours..." : "Publier mon avis"}
          disabled={isLoading}
          onClick={handleSubmit(onSubmit)}
        />
      </div>
    </div>
  );
};

export default AddRating;
