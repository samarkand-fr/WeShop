
"use client";

import { Order, Product, User } from "@prisma/client";
import Heading from "../components/Heading";
import { formatCentsToEuros } from "@/utils/formatPrice";
import { formatNumber } from "@/utils/formatNumber";
import {
  MdInventory2,
  MdPeopleAlt,
  MdShoppingBag,
  MdPayments,
  MdPendingActions,
} from "react-icons/md";

interface SummaryProps {
  orders: Order[];
  products: Product[];
  users: User[];
}

const Summary: React.FC<SummaryProps> = ({ orders, products, users }) => {
  const paidOrders = orders.filter(
    (order) => order.status === "complete"
  );

  const unpaidOrders = orders.filter(
    (order) => order.status === "pending"
  );

  const totalRevenue = paidOrders.reduce(
    (total, order) => total + order.amount,
    0
  );

  const metrics = [
    {
      label: "Total revenue",
      value: formatCentsToEuros(totalRevenue),
      icon: MdPayments,
      tone: "bg-emerald-50 text-emerald-700",
      detail: "From completed orders",
    },
    {
      label: "Orders",
      value: formatNumber(orders.length),
      icon: MdShoppingBag,
      tone: "bg-blue-50 text-blue-700",
      detail: "All order statuses",
    },
    {
      label: "Products",
      value: formatNumber(products.length),
      icon: MdInventory2,
      tone: "bg-violet-50 text-violet-700",
      detail: "In your catalogue",
    },
    {
      label: "Customers",
      value: formatNumber(users.length),
      icon: MdPeopleAlt,
      tone: "bg-pink-50 text-pink-700",
      detail: "Registered customers",
    },
    {
      label: "Pending orders",
      value: formatNumber(unpaidOrders.length),
      icon: MdPendingActions,
      tone: "bg-amber-50 text-amber-700",
      detail: "Awaiting payment completion",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-600">
            Store overview
          </p>
          <Heading title="Dashboard" />
          <p className="mt-2 text-sm text-slate-500">
            A clear snapshot of your store&apos;s performance.
          </p>
        </div>

        <span className="text-xs text-slate-400">
          Live data from your store
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map(({ label, value, icon: Icon, tone, detail }) => (
          <article
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {label}
                </p>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                  {value}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {detail}
                </p>
              </div>

              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}
              >
                <Icon size={22} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Summary;
