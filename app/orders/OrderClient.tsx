"use client";

import { formatPrice } from "@/utils/formatPrice";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  MdAccessTimeFilled,
  MdDeliveryDining,
  MdDone,
  MdRemoveRedEye,
} from "react-icons/md";
import Status from "@/app/components/Status";
import ActionBtn from "@/app/components/ActionBtn";
import { useRouter } from "next/navigation";
import { Order, User } from "@prisma/client";
import moment from "moment";
import "moment/locale/fr";
import Heading from "@/app/components/Heading";

interface OrdersClientProps {
  orders: ExtendedOrder[];
}

type ExtendedOrder = Order & {
  user: User;
};

const OrderClient: React.FC<OrdersClientProps> = ({ orders }) => {
  const router = useRouter();
  moment.locale("fr");

  const rows = orders
    ? orders.map((order) => ({
        id: order.id,
        customer: order.user.name,
        amount: formatPrice(order.amount / 100),
        paymentStatus: order.status,
        date: moment(order.createdDate).fromNow(),
        deliveryStatus: order.deliveryStatus,
      }))
    : [];

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "Référence",
      width: 220,
    },
    {
      field: "customer",
      headerName: "Client",
      width: 140,
    },
    {
      field: "amount",
      headerName: "Montant",
      width: 120,
      renderCell: (params) => (
        <div className="font-bold text-[#18181B]">{params.row.amount}</div>
      ),
    },
    {
      field: "paymentStatus",
      headerName: "Paiement",
      width: 140,
      renderCell: (params) => (
        <div className="font-bold text-[#18181B]">
          {params.row.paymentStatus === "pending" ? (
            <Status
              text="En attente"
              icon={MdAccessTimeFilled}
              bg="bg-slate-200"
              color="text-slate-700"
            />
          ) : params.row.paymentStatus === "complete" ? (
            <Status
              text="Payée"
              icon={MdDone}
              bg="bg-[#EEF4F0]"
              color="text-[#2D5A43]"
            />
          ) : (
            <Status
              text="Échouée"
              icon={MdAccessTimeFilled}
              bg="bg-rose-100"
              color="text-rose-700"
            />
          )}
        </div>
      ),
    },
    {
      field: "deliveryStatus",
      headerName: "Livraison",
      width: 150,
      renderCell: (params) => (
        <div className="font-bold text-[#18181B]">
          {params.row.deliveryStatus === "pending" ? (
            <Status
              text="En préparation"
              icon={MdAccessTimeFilled}
              bg="bg-slate-200"
              color="text-slate-700"
            />
          ) : params.row.deliveryStatus === "dispatched" ? (
            <Status
              text="Expédiée"
              icon={MdDeliveryDining}
              bg="bg-[#FAF1EB]"
              color="text-[#C27849]"
            />
          ) : params.row.deliveryStatus === "delivered" ? (
            <Status
              text="Livrée"
              icon={MdDone}
              bg="bg-[#EEF4F0]"
              color="text-[#2D5A43]"
            />
          ) : null}
        </div>
      ),
    },
    {
      field: "date",
      headerName: "Date",
      width: 140,
    },
    {
      field: "actions",
      headerName: "Détails",
      width: 120,
      renderCell: (params) => (
        <div className="flex w-full justify-start gap-3">
          <ActionBtn
            icon={MdRemoveRedEye}
            onClick={() => {
              router.push(`/order/${params.row.id}`);
            }}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-[1150px] py-8">
      <div className="mb-6">
        <Heading title="Mes commandes" />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-card">
        <div className="min-w-[760px]">
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { page: 0, pageSize: 5 },
              },
            }}
            pageSizeOptions={[5, 10]}
            disableRowSelectionOnClick
          />
        </div>
      </div>
    </div>
  );
};

export default OrderClient;
