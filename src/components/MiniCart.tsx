"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { money } from "@/lib/format";
import { useStore } from "./StoreProvider";

export function MiniCart({ onClose }: { onClose: () => void }) {
  const { cart, totals, removeLine } = useStore();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const t = setTimeout(() => document.addEventListener("mousedown", onDown), 0);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mousedown", onDown);
    };
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute right-0 top-[calc(100%+12px)] z-50 w-[340px] max-w-[calc(100vw-40px)] border border-line bg-white p-5 shadow-xl"
    >
      {cart.length === 0 ? (
        <p className="py-6 text-center text-muted">No products in the cart.</p>
      ) : (
        <>
          <ul className="max-h-[50vh] divide-y divide-line overflow-auto">
            {cart.map((l) => (
              <li key={l.key} className="flex gap-3 py-3">
                {l.image && (
                  <Link href={`/product/${l.slug}`} onClick={onClose} className="shrink-0">
                    <Image src={l.image} alt="" width={64} height={64} className="h-16 w-16 object-cover" />
                  </Link>
                )}
                <div className="min-w-0 flex-1 text-sm">
                  <Link href={`/product/${l.slug}`} onClick={onClose} className="font-heading text-ink hover:text-accent">
                    {l.name}
                  </Link>
                  {Object.entries(l.options).map(([k, v]) => (
                    <div key={k} className="text-xs text-muted">
                      {k}: {v}
                    </div>
                  ))}
                  <div className="mt-1 text-muted">
                    {l.qty} × {money(l.cartonPrice)}
                  </div>
                </div>
                <button
                  onClick={() => removeLine(l.key)}
                  className="h-6 w-6 shrink-0 rounded-full text-lg leading-none text-muted hover:bg-soft hover:text-accent"
                  aria-label={`Remove ${l.name}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-line pt-3 font-heading">
            <span>Subtotal:</span>
            <strong>{money(totals.subtotal)}</strong>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link href="/cart" onClick={onClose} className="btn btn-outline text-sm">
              View cart
            </Link>
            <Link href="/checkout" onClick={onClose} className="btn text-sm">
              Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
