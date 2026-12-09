"use client";

import { useEffect, useState } from "react";
import Heading from "../components/Heading";
import Input from "../components/inputs/Input";
import { FieldValues, useForm, SubmitHandler } from "react-hook-form";
import Button from "../components/Button";
import Link from "next/link";
import { AiOutlineGoogle } from "react-icons/ai";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { SafeUser } from "@/types";

interface LoginFormProps {
  currentUser: SafeUser | null | undefined;
}

const LoginForm: React.FC<LoginFormProps> = ({ currentUser }) => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const router = useRouter();

  useEffect(() => {
    if (currentUser) {
      router.push("/cart");
      router.refresh();
    }
  }, [currentUser, router]);

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    setIsLoading(true);

    signIn("credentials", {
      ...data,
      redirect: false,
    }).then((response) => {
      setIsLoading(false);

      if (response?.ok) {
        router.push("/cart");
        router.refresh();
        toast.success("Connexion réussie");
      }
      if (response?.error) {
        toast.error("E-mail ou mot de passe invalide");
      }
    });
  };

  if (currentUser) {
    return (
      <p className="text-center text-sm text-[#52525B]">
        Connecté, redirection en cours...
      </p>
    );
  }

  return (
    <>
      <Heading title="Se connecter à WeShop" />
      <Button
        outline
        label="Continuer avec Google"
        icon={AiOutlineGoogle}
        onClick={() => {
          signIn("google", { callbackUrl: "/cart" });
        }}
      />
      <hr className="h-px w-full bg-[#E5E7EB]" />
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
        label={isLoading ? "Connexion..." : "Se connecter"}
        disabled={isLoading}
        onClick={handleSubmit(onSubmit)}
      />
      <p className="text-sm text-[#52525B]">
        Pas encore de compte ?{" "}
        <Link
          href="/register"
          className="font-medium text-[#2D5A43] underline underline-offset-4"
        >
          Créer un compte
        </Link>
      </p>
    </>
  );
};

export default LoginForm;
