import { CartProductType } from "@/types";
import Image from "next/image";
import { trancateText } from "@/utils/trancateText";
import { formatPrice } from "@/utils/formatPrice";

interface OrderItemProps {
  item: CartProductType;
}

const OrderItem: React.FC<OrderItemProps> = ({ item }) => {
  return (
    <div className="grid grid-cols-5 items-center gap-3 border-t border-[#E5E7EB] py-4 text-xs md:text-sm">
      <div className="col-span-2 flex items-center gap-3">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F8F7F4]">
          <Image
            src={item.selectedImg.image}
            alt={item.name}
            className="object-contain p-1.5"
            fill
            sizes="64px"
          />
        </div>
        <div className="min-w-0 flex flex-col gap-0.5">
          <div className="font-medium text-[#18181B] line-clamp-2">
            {trancateText(item.name)}
          </div>
          <div className="text-xs text-[#52525B]">
            {item.selectedImg.color}
          </div>
        </div>
      </div>
      <div className="justify-self-center text-[#52525B]">
        {formatPrice(item.price)}
      </div>
      <div className="justify-self-center font-medium text-[#18181B]">
        {item.quantity}
      </div>
      <div className="justify-self-end font-semibold text-[#18181B]">
        {formatPrice(item.price * item.quantity)}
      </div>
    </div>
  );
};

export default OrderItem;
