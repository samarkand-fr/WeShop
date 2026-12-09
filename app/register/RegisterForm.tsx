"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useForm, SubmitHandler } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AiOutlineGoogle } from "react-icons/ai";
import Heading from "../components/Heading";
import Input from "../components/inputs/Input";
import Button from "../components/Button";
import Link from "next/link";
import { SafeUser } from "@/types";

interface RegisterFormProps {
  currentUser: SafeUser | null | undefined;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ currentUser }) => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const router = useRouter();

  useEffect(() => {
    if (currentUser) {
      router.push("/cart");
    }
  }, [currentUser, router]);

  const onSubmit: SubmitHandler<any> = async (data) => {
    setIsLoading(true);

    try {
      await axios.post("/api/register", data);

      const signInResponse = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (signInResponse?.ok) {
        router.push("/cart");
        toast.success("Compte créé et connecté");
      } else {
        toast.error("E-mail ou mot de passe invalide");
      }
    } catch (error) {
      toast.error("Une erreur est survenue lors de l'inscription");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Heading title="Créer un compte WeShop" />
      <Button
        outline
        label="Continuer avec Google"
        icon={AiOutlineGoogle}
        onClick={() => signIn("google", { callbackUrl: "/cart" })}
      />
      <hr className="h-px w-full bg-[#E5E7EB]" />

      <Input
        id="name"
        label="Nom complet"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />
      <Input
        id="email"
        label="Adresse e-mail"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />
      <Input
        id="password"
        label="Mot de passe"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
        type="password"
      />

      <Button
        label={isLoading ? "Création..." : "Créer mon compte"}
        disabled={isLoading}
        onClick={handleSubmit(onSubmit)}
      />

      <p className="text-sm text-[#52525B]">
        Vous avez déjà un compte ?{" "}
        <Link
          href="/login"
          className="font-medium text-[#2D5A43] underline underline-offset-4"
        >
          Se connecter
        </Link>
      </p>
    </>
  );
};

export default RegisterForm;
