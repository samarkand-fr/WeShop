"use client";

import { useRouter } from "next/navigation";
import queryString from "query-string";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { MdSearch } from "react-icons/md";

const SearchBar = () => {
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm<FieldValues>({
    defaultValues: { searchTerm: "" },
  });

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    const searchTerm = String(data.searchTerm ?? "").trim();
    if (!searchTerm) {
      router.push("/");
      return;
    }

    const url = queryString.stringifyUrl(
      { url: "/", query: { searchTerm } },
      { skipNull: true }
    );
    router.push(url);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      role="search"
      className="flex w-full max-w-md items-center"
    >
      <label htmlFor="product-search" className="sr-only">
        Rechercher des produits
      </label>
      <input
        id="product-search"
        {...register("searchTerm")}
        autoComplete="off"
        type="search"
        placeholder="Rechercher un accessoire ergonomique..."
        className="w-full rounded-l-xl border border-[#E5E7EB] bg-[#F8F7F4] px-4 py-2 text-sm text-[#18181B] outline-none transition placeholder:text-[#52525B]/70 focus:border-[#2D5A43] focus:bg-white"
      />
      <button
        type="submit"
        className="inline-flex items-center gap-1.5 rounded-r-xl border border-l-0 border-[#2D5A43] bg-[#2D5A43] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#234735]"
      >
        <MdSearch size={18} />
        <span className="hidden sm:inline">Rechercher</span>
      </button>
    </form>
  );
};

export default SearchBar;
