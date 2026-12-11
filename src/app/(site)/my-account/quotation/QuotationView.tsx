"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { QuotationDocument } from "@/components/QuotationDocument";
import { useStore } from "@/components/StoreProvider";

export function QuotationView() {
  const id = useSearchParams().get("id");
  const { ready, orders } = useStore();
  if (!ready) return <div className="h-40" />;
  const order = orders.find((o) => o.id === id);
  if (!order) return <p className="text-muted">Quotation not found.</p>;
  return (
    <div>
      <div className="no-print mb-6 flex flex-wrap gap-3">
        <button onClick={() => window.print()} className="btn">
          Print / Save as PDF
        </button>
        <Link href={`/my-account/view-order?id=${order.id}`} className="btn btn-outline">
          Back to order
        </Link>
      </div>
      <div className="border border-line bg-soft p-4 print:border-0 print:bg-white print:p-0">
        <QuotationDocument order={order} />
      </div>
    </div>
  );
}
