"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/components/StoreProvider";
import { terms } from "@/lib/config";
import { formatDate, money } from "@/lib/format";

export function OrderReceived() {
  const id = useSearchParams().get("id");
  const { ready, orders } = useStore();
  if (!ready) return <div className="h-40" />;
  const order = orders.find((o) => o.id === id);
  if (!order)
    return (
      <p className="text-muted">
        We could not find this quotation. <Link className="text-brand underline" href="/my-account/orders">See your orders</Link>.
      </p>
    );

  return (
    <div className="max-w-3xl">
      <p className="border-l-4 border-brand bg-[#e7f1f3] p-4 text-[15px] text-ink">
        Thank you. Your quotation has been issued and sent to {order.billing.email}. Please review it and confirm your order with
        your PO.
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-6 text-[14px] md:grid-cols-4">
        <li>
          <span className="block text-muted">Quotation number</span>
          <strong className="text-ink">{order.number}</strong>
        </li>
        <li>
          <span className="block text-muted">Date</span>
          <strong className="text-ink">{formatDate(order.createdAt)}</strong>
        </li>
        <li>
          <span className="block text-muted">Total</span>
          <strong className="text-ink">{money(order.totals.total)}</strong>
        </li>
        <li>
          <span className="block text-muted">Terms</span>
          <strong className="text-ink">{terms.incoterm}</strong>
        </li>
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/my-account/quotation?id=${order.id}`} className="btn">
          View / print quotation
        </Link>
        <Link href={`/confirmation?order=${order.number}`} className="btn btn-outline">
          Confirm order with PO
        </Link>
      </div>
      <p className="mt-6 text-sm text-muted">
        The quotation is valid for {terms.quotationValidityDays} days. Stock may change after the quotation is issued; our team will
        contact you directly if so.
      </p>
    </div>
  );
}
