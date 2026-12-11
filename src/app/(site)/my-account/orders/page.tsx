"use client";

import Link from "next/link";
import { statusLabels, useStore } from "@/components/StoreProvider";
import { formatDate, money } from "@/lib/format";

export default function OrdersPage() {
  const { ready, orders } = useStore();
  if (!ready) return <div className="h-40" />;
  if (orders.length === 0)
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 border-l-4 border-brand bg-soft p-4">
        <span>No order has been made yet.</span>
        <Link href="/shop" className="btn">
          Browse products
        </Link>
      </div>
    );
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-[15px]">
        <thead className="border-b border-line font-heading text-ink">
          <tr>
            <th className="py-3">Order</th>
            <th className="py-3">Date</th>
            <th className="py-3">Status</th>
            <th className="py-3">Total</th>
            <th className="py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b border-line">
              <td className="py-3">
                <Link href={`/my-account/view-order?id=${o.id}`} className="text-brand underline">
                  #{o.number}
                </Link>
              </td>
              <td className="py-3">{formatDate(o.createdAt)}</td>
              <td className="py-3">{statusLabels[o.status]}</td>
              <td className="py-3">
                {money(o.totals.total)} for {o.totals.cartons} carton{o.totals.cartons === 1 ? "" : "s"}
              </td>
              <td className="py-3">
                <Link href={`/my-account/view-order?id=${o.id}`} className="btn px-4 py-1.5 text-sm">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
