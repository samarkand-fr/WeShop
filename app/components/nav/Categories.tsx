"use client";

import { categories } from "@/utils/categories";
import Container from "../Container";
import Category from "./Category";
import { usePathname, useSearchParams } from "next/navigation";

const Categories = () => {
  const params = useSearchParams();
  const category = params?.get("category");
  const pathname = usePathname();

  if (pathname !== "/") return null;

  return (
    <div className="bg-white">
      <Container>
        <div className="flex flex-row items-center justify-between gap-2 overflow-x-auto">
          {categories.map((item) => (
            <Category
              key={item.label}
              label={item.label}
              icon={item.icon}
              selected={
                category === item.label ||
                (!category && (item.label === "Tout" || item.label === "All"))
              }
            />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Categories;
