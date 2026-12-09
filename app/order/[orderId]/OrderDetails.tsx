import { Order } from "@prisma/client";
import Heading from "../../components/Heading";
import { formatPriceToDollars } from "@/utils/formatPrice";
import { MdAccessTimeFilled, MdDeliveryDining, MdDone } from "react-icons/md";
import Status from "../../components/Status";
import moment from "moment";
import "moment/locale/fr";
import OrderItem from "./OrderItem";

interface OrderDetailsProps {
  order: Order;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({ order }) => {
  moment.locale("fr");

  return (
    <div className="mx-auto max-w-[1150px] flex flex-col gap-3 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-card sm:p-8">
      <Heading title="Détails de la commande" />

      <div className="text-sm text-[#52525B]">
        Référence : <span className="font-mono text-[#18181B]">{order.id}</span>
      </div>
      <div className="text-sm text-[#52525B]">
        Montant total :{" "}
        <span className="font-bold text-[#18181B]">
          {formatPriceToDollars(order.amount)}
        </span>
      </div>

      <div className="flex items-center gap-2 text-sm text-[#52525B]">
        <span>Statut du paiement :</span>
        <div>
          {order.status === "pending" ? (
            <Status
              text="En attente"
              icon={MdAccessTimeFilled}
              color="text-slate-700"
              bg="bg-slate-200"
            />
          ) : order.status === "complete" ? (
            <Status
              text="Payée"
              icon={MdDone}
              color="text-[#2D5A43]"
              bg="bg-[#EEF4F0]"
            />
          ) : (
            <Status
              text="Échouée"
              icon={MdAccessTimeFilled}
              color="text-rose-700"
              bg="bg-rose-100"
            />
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-[#52525B]">
        <span>Statut de livraison :</span>
        <div>
          {order.deliveryStatus === "pending" ? (
            <Status
              text="En préparation"
              icon={MdAccessTimeFilled}
              color="text-slate-700"
              bg="bg-slate-200"
            />
          ) : order.deliveryStatus === "dispatched" ? (
            <Status
              text="Expédiée"
              icon={MdDeliveryDining}
              color="text-[#C27849]"
              bg="bg-[#FAF1EB]"
            />
          ) : order.deliveryStatus === "delivered" ? (
            <Status
              text="Livrée"
              icon={MdDone}
              color="text-[#2D5A43]"
              bg="bg-[#EEF4F0]"
            />
          ) : null}
        </div>
      </div>

      <div className="text-sm text-[#52525B]">
        Date : {moment(order.createdDate).fromNow()}
      </div>

      <div className="mt-4">
        <h2 className="mb-3 font-semibold text-[#18181B]">Articles commandés</h2>
        <div className="grid grid-cols-5 items-center gap-4 border-b border-[#E5E7EB] pb-2 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
          <div className="col-span-2 justify-self-start">Produit</div>
          <div className="justify-self-center">Prix</div>
          <div className="justify-self-center">Quantité</div>
          <div className="justify-self-end">Total</div>
        </div>
        {order.products &&
          order.products.map((item) => {
            return <OrderItem key={item.id + item.selectedImg.color} item={item} />;
          })}
      </div>
    </div>
  );
};

export default OrderDetails;
