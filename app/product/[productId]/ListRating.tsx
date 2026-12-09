import Avatar from "@/app/components/Avatar";
import Heading from "@/app/components/Heading";
import { Rating } from "@mui/material";
import moment from "moment";
import "moment/locale/fr";

interface ListRatingProps {
  product: any;
}

const ListRating: React.FC<ListRatingProps> = ({ product }) => {
  moment.locale("fr");
  const reviews = product.reviews ?? [];

  if (reviews.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card">
        <Heading title="Avis clients" />
        <p className="mt-2 text-sm text-[#52525B]">
          Aucun avis pour le moment. Soyez le premier à partager votre retour sur ce produit !
        </p>
      </div>
    );
  }

  const averageRating =
    reviews.reduce((sum: number, item: any) => sum + item.rating, 0) /
    reviews.length;

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r: any) => r.rating === star).length;
    const pct = Math.round((count / reviews.length) * 100);
    return { star, count, pct };
  });

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card">
      <Heading title={`Avis clients (${reviews.length})`} />

      <div className="mt-4 grid gap-6 border-b border-[#E5E7EB] pb-6 sm:grid-cols-[200px_1fr]">
        <div className="flex flex-col justify-center rounded-2xl bg-[#F8F7F4] p-4 text-center">
          <span className="text-4xl font-bold text-[#18181B]">
            {averageRating.toFixed(1)}
          </span>
          <div className="my-1 flex justify-center">
            <Rating value={averageRating} readOnly precision={0.5} size="small" />
          </div>
          <span className="text-xs text-[#52525B]">
            Basé sur {reviews.length} avis
          </span>
        </div>

        <div className="flex flex-col justify-center gap-1.5">
          {distribution.map((row) => (
            <div key={row.star} className="flex items-center gap-3 text-xs">
              <span className="w-10 font-medium text-[#52525B]">
                {row.star} ★
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F8F7F4]">
                <div
                  className="h-full rounded-full bg-[#2D5A43]"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="w-8 text-right text-[#52525B]">{row.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 divide-y divide-[#E5E7EB] text-sm">
        {reviews.map((review: any) => (
          <div key={review.id} className="py-4 first:pt-2 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <Avatar src={review?.user?.image} />
                <div>
                  <div className="font-semibold text-[#18181B]">
                    {review?.user?.name ?? "Client WeShop"}
                  </div>
                  <div className="text-xs text-[#52525B]">
                    {moment(review.createdDate).fromNow()}
                  </div>
                </div>
              </div>
              <Rating value={review.rating} readOnly size="small" />
            </div>
            <p className="mt-3 leading-relaxed text-[#52525B]">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListRating;
