"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { terms } from "@/lib/config";
import { money } from "@/lib/format";

function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex h-[54px] border border-[#ddd]">
      <button type="button" className="w-8 text-text hover:bg-soft" aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(1, value - 1))}>
        -
      </button>
      <input
        type="number"
        min={1}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(Math.max(1, Number(e.target.value) || 1))}
        className="w-11 border-x border-[#ddd] text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" className="w-8 text-text hover:bg-soft" aria-label={`Increase ${label}`} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}

export function CartView() {
  const { ready, cart, totals, setQty, removeLine, user, orders } = useStore();
  // Quantities are edited locally and applied with "Update Cart", as in WooCommerce.
  const [draft, setDraft] = useState<Record<string, number>>({});
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft(Object.fromEntries(cart.map((l) => [l.key, l.qty])));
  }, [cart]);

  if (!ready) return <div className="h-40" />;
  if (cart.length === 0)
    return (
      <div className="py-10 text-center">
        <p className="mb-6 text-[18px] text-muted">Your cart is currently empty.</p>
        <Link href="/shop" className="btn">
          Return to shop
        </Link>
      </div>
    );

  const dirty = cart.some((l) => draft[l.key] !== undefined && draft[l.key] !== l.qty);
  const lastShip = orders[0]?.shipping ?? orders[0]?.billing;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_390px] lg:gap-8">
      <div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-center text-[17px] text-text">
            <thead className="border-b border-line text-[17px] font-medium uppercase">
              <tr>
                <th className="w-10" />
                <th className="w-28 py-4 font-medium leading-tight">Item number</th>
                <th className="py-4 font-medium" colSpan={2}>
                  Description
                </th>
                <th className="py-4 font-medium">Price</th>
                <th className="py-4 font-medium">Quantity</th>
                <th className="py-4 font-medium">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((l) => (
                <tr key={l.key} className="border-b border-line">
                  <td className="py-5">
                    <button onClick={() => removeLine(l.key)} className="text-xl hover:text-accent" aria-label={`Remove ${l.name}`}>
                      ✕
                    </button>
                  </td>
                  <td className="py-5">{l.sku}</td>
                  <td className="w-20 py-5">
                    {l.image && (
                      <Link href={`/product/${l.slug}`}>
                        <Image src={l.image} alt="" width={64} height={72} className="h-[72px] w-16 object-cover" />
                      </Link>
                    )}
                  </td>
                  <td className="max-w-[200px] py-5 text-left">
                    <Link href={`/product/${l.slug}`} className="hover:text-accent">
                      {l.name}
                      {Object.values(l.options).filter(Boolean).length > 0 && ` - ${Object.values(l.options).join(", ")}`}
                    </Link>
                  </td>
                  <td className="py-5">{money(l.cartonPrice)}</td>
                  <td className="py-5">
                    <Stepper label={`${l.name} quantity`} value={draft[l.key] ?? l.qty} onChange={(n) => setDraft((d) => ({ ...d, [l.key]: n }))} />
                  </td>
                  <td className="py-5">{money(l.cartonPrice * l.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-center">
          <button
            className="btn btn-gray px-5 py-2.5 text-[16px]"
            disabled={!dirty}
            onClick={() => cart.forEach((l) => draft[l.key] !== l.qty && setQty(l.key, draft[l.key]))}
          >
            Update Cart
          </button>
        </div>
      </div>

      <aside className="h-fit">
        <h2 className="border-b border-line pb-3 text-[24px] font-medium uppercase text-text">Cart totals</h2>
        <dl className="divide-y divide-line text-[16px] text-text">
          <div className="flex justify-between py-5">
            <dt className="font-medium">Subtotal</dt>
            <dd>{money(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-6 py-5">
            <dt className="font-medium">Shipping</dt>
            <dd className="text-right">
              {terms.incoterm}
              {lastShip && (
                <span className="mt-2 block">
                  Shipping to{" "}
                  <strong>
                    {[lastShip.address1, lastShip.city, lastShip.postcode].filter(Boolean).join(", ")}, {lastShip.country}
                  </strong>
                  .
                </span>
              )}
              {!lastShip && user && <span className="mt-2 block text-muted">Shipping to {user.country}.</span>}
            </dd>
          </div>
          {totals.handlingFee > 0 && (
            <div className="flex justify-between py-5">
              <dt className="font-medium">Handling Charge</dt>
              <dd>{money(totals.handlingFee)}</dd>
            </div>
          )}
          <div className="flex justify-between py-5">
            <dt className="font-medium">Total</dt>
            <dd className="font-medium">{money(totals.total)}</dd>
          </div>
          <div className="flex justify-between py-5">
            <dt className="font-medium">Total Weight</dt>
            <dd>{totals.weightKg ? `${+totals.weightKg.toFixed(2)} kg` : "–"}</dd>
          </div>
          <div className="flex justify-between py-5">
            <dt className="font-medium">Total CBM:</dt>
            <dd>
              {+totals.cbm.toFixed(3)}m<sup>3</sup>
            </dd>
          </div>
        </dl>
        <Link href="/checkout" className="btn mt-2 w-full py-3.5 text-[17px]">
          Proceed to checkout
        </Link>
        <Link href="/shop" className="btn btn-dark mt-3 w-full py-3.5 text-[17px]">
          Continue Shopping
        </Link>
      </aside>
    </div>
  );
}
