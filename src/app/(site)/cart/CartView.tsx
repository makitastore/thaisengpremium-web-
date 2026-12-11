"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { terms } from "@/lib/config";
import { money } from "@/lib/format";

export function CartView() {
  const { ready, cart, totals, setQty, removeLine } = useStore();
  if (!ready) return <div className="h-40" />;
  if (cart.length === 0)
    return (
      <div className="py-10 text-center">
        <p className="mb-6 text-lg text-muted">Your cart is currently empty.</p>
        <Link href="/shop" className="btn">
          Return to shop
        </Link>
      </div>
    );

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[15px]">
          <thead className="border-b border-line font-heading text-ink">
            <tr>
              <th className="py-3" colSpan={2}>
                Description
              </th>
              <th className="py-3">Item number</th>
              <th className="py-3">Price</th>
              <th className="py-3">Quantity</th>
              <th className="py-3 text-right">Subtotal</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {cart.map((l) => (
              <tr key={l.key} className="border-b border-line align-middle">
                <td className="w-20 py-4">
                  {l.image && (
                    <Link href={`/product/${l.slug}`}>
                      <Image src={l.image} alt="" width={64} height={64} className="h-16 w-16 object-cover" />
                    </Link>
                  )}
                </td>
                <td className="py-4 pr-4">
                  <Link href={`/product/${l.slug}`} className="font-heading text-ink hover:text-accent">
                    {l.name}
                  </Link>
                  {Object.entries(l.options).map(([k, v]) => (
                    <div key={k} className="text-sm text-muted">
                      {k}: {v}
                    </div>
                  ))}
                </td>
                <td className="py-4 text-muted">{l.sku}</td>
                <td className="py-4">{money(l.cartonPrice)}</td>
                <td className="py-4">
                  <input
                    type="number"
                    min={1}
                    value={l.qty}
                    onChange={(e) => setQty(l.key, Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 border border-[#ccc] px-2 py-1.5 text-center"
                    aria-label={`${l.name} quantity`}
                  />
                </td>
                <td className="py-4 text-right">{money(l.cartonPrice * l.qty)}</td>
                <td className="py-4 pl-3 text-right">
                  <button
                    onClick={() => removeLine(l.key)}
                    className="h-7 w-7 rounded-full text-xl leading-none text-muted hover:bg-soft hover:text-accent"
                    aria-label={`Remove ${l.name}`}
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link href="/shop" className="mt-6 inline-block text-sm text-brand underline">
          ← Continue shopping
        </Link>
      </div>

      <aside className="h-fit border border-line p-6">
        <h2 className="mb-4 text-2xl font-normal">Cart totals</h2>
        <dl className="divide-y divide-line text-[15px]">
          <div className="flex justify-between py-3">
            <dt>Subtotal</dt>
            <dd>{money(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt>Shipping</dt>
            <dd>{terms.incoterm}</dd>
          </div>
          {totals.handlingFee > 0 && (
            <div className="flex justify-between py-3">
              <dt>
                Handling
                <span className="block text-xs text-muted">Orders under {money(terms.handlingFeeThreshold)}</span>
              </dt>
              <dd>{money(totals.handlingFee)}</dd>
            </div>
          )}
          <div className="flex justify-between py-3 font-heading text-lg text-ink">
            <dt>Total</dt>
            <dd>{money(totals.total)}</dd>
          </div>
          <div className="flex justify-between py-3 text-muted">
            <dt>Total CBM</dt>
            <dd>{totals.cbm.toFixed(2)} m³</dd>
          </div>
          {totals.weightKg > 0 && (
            <div className="flex justify-between py-3 text-muted">
              <dt>Total Weight</dt>
              <dd>{totals.weightKg.toFixed(1)} kg</dd>
            </div>
          )}
        </dl>
        <Link href="/checkout" className="btn mt-4 w-full">
          Proceed to checkout
        </Link>
      </aside>
    </div>
  );
}
