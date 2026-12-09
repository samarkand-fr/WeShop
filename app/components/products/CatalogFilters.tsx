"use client";

import { useRouter, useSearchParams } from "next/navigation";
import queryString from "query-string";
import { useCallback } from "react";

const CatalogFilters = () => {
  const router = useRouter();
  const params = useSearchParams();

  const currentUsage = params?.get("usage") ?? "";
  const currentVesa = params?.get("vesa") ?? "";
  const currentMaxPrice = params?.get("maxPrice") ?? "";
  const currentInStock = params?.get("inStock") === "true";
  const currentSort = params?.get("sortBy") ?? "";

  const updateFilter = useCallback(
    (key: string, value: string | boolean | null) => {
      const currentQuery = params ? queryString.parse(params.toString()) : {};
      const nextQuery: Record<string, unknown> = {
        ...currentQuery,
        [key]: value === "" || value === false ? null : value,
      };

      const url = queryString.stringifyUrl(
        {
          url: "/",
          query: nextQuery as queryString.StringifiableRecord,
        },
        { skipNull: true, skipEmptyString: true }
      );
      router.push(url);
    },
    [params, router]
  );

  const hasActiveFilters = Boolean(
    currentUsage ||
      currentVesa ||
      currentMaxPrice ||
      currentInStock ||
      currentSort ||
      params?.get("category") ||
      params?.get("searchTerm")
  );

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-card">
      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Filtrer par usage"
          value={currentUsage}
          onChange={(e) => updateFilter("usage", e.target.value)}
          className="rounded-xl border border-[#E5E7EB] bg-[#F8F7F4] px-3 py-2 text-xs font-medium text-[#18181B] outline-none focus:border-[#2D5A43]"
        >
          <option value="">Usage : Tous</option>
          <option value="TELETRAVAIL">Télétravail</option>
          <option value="BUREAU">Bureau</option>
          <option value="NOMADE">Nomade</option>
        </select>

        <select
          aria-label="Filtrer par compatibilité VESA"
          value={currentVesa}
          onChange={(e) => updateFilter("vesa", e.target.value)}
          className="rounded-xl border border-[#E5E7EB] bg-[#F8F7F4] px-3 py-2 text-xs font-medium text-[#18181B] outline-none focus:border-[#2D5A43]"
        >
          <option value="">VESA : Tous</option>
          <option value="75x75">VESA 75×75</option>
          <option value="100x100">VESA 100×100</option>
        </select>

        <select
          aria-label="Filtrer par prix maximum"
          value={currentMaxPrice}
          onChange={(e) => updateFilter("maxPrice", e.target.value)}
          className="rounded-xl border border-[#E5E7EB] bg-[#F8F7F4] px-3 py-2 text-xs font-medium text-[#18181B] outline-none focus:border-[#2D5A43]"
        >
          <option value="">Budget : Tous</option>
          <option value="50">Moins de 50 €</option>
          <option value="100">Moins de 100 €</option>
          <option value="150">Moins de 150 €</option>
        </select>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8F7F4] px-3 py-2 text-xs font-medium text-[#18181B]">
          <input
            type="checkbox"
            checked={currentInStock}
            onChange={(e) => updateFilter("inStock", e.target.checked)}
            className="h-3.5 w-3.5 accent-[#2D5A43]"
          />
          <span>En stock uniquement</span>
        </label>
      </div>

      <div className="flex items-center gap-3">
        <select
          aria-label="Trier les produits"
          value={currentSort}
          onChange={(e) => updateFilter("sortBy", e.target.value)}
          className="rounded-xl border border-[#E5E7EB] bg-[#F8F7F4] px-3 py-2 text-xs font-medium text-[#18181B] outline-none focus:border-[#2D5A43]"
        >
          <option value="">Trier : Pertinence</option>
          <option value="newest">Nouveautés</option>
          <option value="price_asc">Prix croissant</option>
          <option value="price_desc">Prix décroissant</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => router.push("/")}
            className="text-xs font-medium text-[#C27849] underline underline-offset-4 hover:text-[#18181B]"
          >
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
};

export default CatalogFilters;
