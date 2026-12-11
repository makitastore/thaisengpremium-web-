"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { statusLabels, useStore } from "@/components/StoreProvider";
import { terms } from "@/lib/config";
import { formatDate, money } from "@/lib/format";
import type { Address, OrderStatus } from "@/lib/types";

const flow: OrderStatus[] = ["quotation", "po-confirmed", "pi-issued", "ready-to-ship", "shipped", "awaiting-payment", "paid"];

function AddressBlock({ title, a }: { title: string; a: Address }) {
  return (
    <div>
      <h3 className="mb-2 text-lg font-normal">{title}</h3>
      <address className="not-italic leading-relaxed text-muted">
        {a.firstName} {a.lastName}
        <br />
        {a.company}
        <br />
        {a.address1}
        {a.address2 ? `, ${a.address2}` : ""}
        <br />
        {[a.city, a.state, a.postcode].filter(Boolean).join(" ")}
        <br />
        {a.country}
        {a.phone && (
          <>
            <br />
            {a.phone}
          </>
        )}
        {a.email && (
          <>
            <br />
            {a.email}
          </>
        )}
      </address>
    </div>
  );
}

export function OrderDetail() {
  const id = useSearchParams().get("id");
  const { ready, orders, setOrderStatus } = useStore();
  if (!ready) return <div className="h-40" />;
  const order = orders.find((o) => o.id === id);
  if (!order) return <p className="text-muted">Order not found.</p>;
  const step = flow.indexOf(order.status);

  return (
    <div className="space-y-10">
      <p className="text-[15px]">
        Order <mark className="bg-transparent font-semibold text-ink">#{order.number}</mark> was placed on{" "}
        <mark className="bg-transparent font-semibold text-ink">{formatDate(order.createdAt)}</mark> and is currently{" "}
        <mark className="bg-transparent font-semibold text-ink">{statusLabels[order.status]}</mark>.
      </p>

      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {flow.map((s, i) => (
          <li
            key={s}
            className={`border-t-4 pt-2 text-[13px] ${i <= step ? "border-brand text-ink" : "border-line text-muted"}`}
          >
            <span className="block font-heading text-xs">{i + 1}</span>
            {statusLabels[s]}
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap gap-3">
        <Link href={`/my-account/quotation?id=${order.id}`} className="btn btn-outline">
          View quotation
        </Link>
        {order.status === "quotation" && (
          <Link href={`/confirmation?order=${order.number}`} className="btn">
            Confirm order with PO
          </Link>
        )}
        {(order.status === "shipped" || order.status === "awaiting-payment") && (
          <Link href={`/payment-confirmation?order=${order.number}`} className="btn">
            Upload payment slip
          </Link>
        )}
      </div>

      <section>
        <h2 className="mb-4 text-2xl font-normal">Order details</h2>
        <table className="w-full text-[15px]">
          <thead className="border-b border-line font-heading text-ink">
            <tr>
              <th className="py-2 text-left">Product</th>
              <th className="py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((l) => (
              <tr key={l.key} className="border-b border-line">
                <td className="py-3">
                  <Link href={`/product/${l.slug}`} className="text-brand underline">
                    {l.name}
                  </Link>{" "}
                  <strong>× {l.qty}</strong>
                  <div className="text-sm text-muted">
                    {l.sku}
                    {Object.entries(l.options).map(([k, v]) => ` · ${k}: ${v}`)}
                  </div>
                </td>
                <td className="py-3 text-right">{money(l.cartonPrice * l.qty)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-b border-line">
              <th className="py-2 text-left font-normal">Subtotal:</th>
              <td className="py-2 text-right">{money(order.totals.subtotal)}</td>
            </tr>
            <tr className="border-b border-line">
              <th className="py-2 text-left font-normal">Shipping:</th>
              <td className="py-2 text-right">{terms.incoterm}</td>
            </tr>
            {order.totals.handlingFee > 0 && (
              <tr className="border-b border-line">
                <th className="py-2 text-left font-normal">Handling:</th>
                <td className="py-2 text-right">{money(order.totals.handlingFee)}</td>
              </tr>
            )}
            <tr className="border-b border-line font-heading text-ink">
              <th className="py-2 text-left font-normal">Total:</th>
              <td className="py-2 text-right">{money(order.totals.total)}</td>
            </tr>
            <tr>
              <th className="py-2 text-left font-normal text-muted">Total CBM:</th>
              <td className="py-2 text-right text-muted">{order.totals.cbm.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
        {(order.poFileName || order.paymentSlipFileName) && (
          <p className="mt-4 text-sm text-muted">
            {order.poFileName && <>PO: {order.poFileName}. </>}
            {order.paymentSlipFileName && <>Payment slip: {order.paymentSlipFileName}.</>}
          </p>
        )}
      </section>

      <section className="grid gap-8 sm:grid-cols-2">
        <AddressBlock title="Billing address" a={order.billing} />
        {order.shipping && <AddressBlock title="Shipping address" a={order.shipping} />}
      </section>

      {step < flow.length - 1 && (
        <div className="border border-dashed border-[#d9b44a] bg-[#fff8e5] p-4 text-sm">
          <strong>Prototype only:</strong> in the live system Thai Seng moves the order forward in Business Central.{" "}
          <button className="text-brand underline" onClick={() => setOrderStatus(order.id, flow[step + 1])}>
            Simulate next step ({statusLabels[flow[step + 1]]})
          </button>
        </div>
      )}
    </div>
  );
}
