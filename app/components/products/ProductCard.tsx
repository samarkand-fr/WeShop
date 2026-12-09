"use client";

import { formatPrice } from "@/utils/formatPrice";
import { trancateText } from "@/utils/trancateText";
import { Rating } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  data: any;
}

const ProductCard: React.FC<ProductCardProps> = ({ data }) => {
  const router = useRouter();

  const productRating =
    data.reviews && data.reviews.length > 0
      ? data.reviews.reduce((acc: number, item: any) => item.rating + acc, 0) /
        data.reviews.length
      : 0;

  const specs = data.ergonomicSpecs;
  const badges: string[] = [];

  if (specs?.vesaCompatibility?.length > 0) {
    badges.push(`VESA ${specs.vesaCompatibility.join("/")}`);
  }
  if (specs?.adjustableHeightMaxCm) {
    badges.push("Réglable en hauteur");
  }
  if (specs?.maxLoadKg) {
    badges.push(`Charge max ${specs.maxLoadKg} kg`);
  }
  if (badges.length === 0 && specs?.materials?.length > 0) {
    badges.push(specs.materials[0]);
  }

  return (
    <div
      onClick={() => router.push(`/product/${data.id}`)}
      className="group col-span-1 cursor-pointer rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2D5A43]/40 hover:shadow-soft flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F8F7F4] mb-4">
          <Image
            fill
            src={data.images?.[0]?.image || "/banner-image.png"}
            alt={data.name}
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
          {!data.inStock && (
            <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#52525B] border border-[#E5E7EB]">
              Rupture
            </span>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2D5A43]">
              {data.category}
            </span>
            <span className="text-[11px] text-[#52525B]">{data.brand}</span>
          </div>

          <h3 className="text-sm font-semibold text-[#18181B] leading-snug line-clamp-2 min-h-[2.5rem]">
            {trancateText(data.name)}
          </h3>

          {badges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {badges.slice(0, 2).map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-md bg-[#FAF1EB] px-2 py-0.5 text-[11px] font-medium text-[#C27849]"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E7EB]/70 flex items-center justify-between">
        <div className="text-base font-bold text-[#18181B]">
          {formatPrice(data.price)}
        </div>
        <div className="flex items-center gap-1">
          <Rating value={productRating} readOnly size="small" precision={0.5} />
          <span className="text-xs text-[#52525B]">
            ({data.reviews?.length || 0})
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
