"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { money } from "@/lib/format";
import { CloseIcon } from "./Icons";
import { useStore } from "./StoreProvider";

/** Slide-in "Shopping cart" panel, opened by the cart icon and after Add to cart. */
export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, totals, removeLine } = useStore();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className={`no-print fixed inset-0 z-[55] ${open ? "" : "pointer-events-none invisible delay-300"}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-[360px] max-w-[90vw] flex-col bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-5">
          <h2 className="text-[17px] font-normal uppercase text-text">Shopping cart</h2>
          <button onClick={onClose} aria-label="Close cart" className="text-text hover:text-accent">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="flex-1 px-5 py-10 text-center text-muted">No products in the cart.</p>
        ) : (
          <ul className="flex-1 divide-y divide-line overflow-auto px-5">
            {cart.map((l) => (
              <li key={l.key} className="flex gap-4 py-4">
                {l.image && (
                  <Link href={`/product/${l.slug}`} onClick={onClose} className="shrink-0">
                    <Image src={l.image} alt="" width={64} height={64} className="h-16 w-16 object-cover" />
                  </Link>
                )}
                <div className="min-w-0 flex-1 text-[15px]">
                  <Link href={`/product/${l.slug}`} onClick={onClose} className="text-text hover:text-accent">
                    {l.name}
                  </Link>
                  {Object.entries(l.options).map(([k, v]) => (
                    <div key={k} className="text-[13px] text-muted">
                      {k}: {v}
                    </div>
                  ))}
                  <div className="mt-1 text-text">
                    {l.qty} × {money(l.cartonPrice)}
                  </div>
                </div>
                <button
                  onClick={() => removeLine(l.key)}
                  className="h-6 w-6 shrink-0 text-xl leading-none text-muted hover:text-accent"
                  aria-label={`Remove ${l.name}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t border-line px-5 pb-6">
          {[
            ["Subtotal:", money(totals.subtotal)],
            ["Total CBM:", `${totals.cbm.toFixed(2)}m³`],
            ["Total Weight:", `${totals.weightKg.toFixed(1)} kg`],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-line py-4 text-[16px]">
              <span className="font-medium uppercase text-text">{k}</span>
              <span className="text-text">{v}</span>
            </div>
          ))}
          <Link href="/cart" onClick={onClose} className="btn mt-5 w-full bg-[#eee] py-3 font-medium uppercase !text-text hover:bg-[#ddd]">
            View cart
          </Link>
          <Link href="/checkout" onClick={onClose} className="btn mt-3 w-full py-3 font-medium uppercase">
            Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}
