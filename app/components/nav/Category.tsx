"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useCallback } from "react";
import { IconType } from "react-icons";
import queryString from "query-string";

interface CategoryProps {
  label: string;
  icon: IconType;
  selected?: boolean;
}

const Category: React.FC<CategoryProps> = ({ label, icon: Icon, selected }) => {
  const router = useRouter();
  const params = useSearchParams();

  const handleClick = useCallback(() => {
    if (label === "Tout" || label === "All") {
      router.push("/");
    } else {
      let currentQuery = {};
      if (params) {
        currentQuery = queryString.parse(params.toString());
      }
      const updatedQuery: Record<string, unknown> = {
        ...currentQuery,
        category: label,
      };
      const url = queryString.stringifyUrl(
        {
          url: "/",
          query: updatedQuery as queryString.StringifiableRecord,
        },
        { skipNull: true }
      );
      router.push(url);
    }
  }, [label, params, router]);

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex shrink-0 items-center justify-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition cursor-pointer ${
        selected
          ? "border-[#2D5A43] text-[#2D5A43]"
          : "border-transparent text-[#52525B] hover:text-[#2D5A43]"
      }`}
    >
      <Icon
        size={19}
        className={selected ? "text-[#2D5A43]" : "text-[#52525B]"}
      />
      <span>{label}</span>
    </button>
  );
};

export default Category;
