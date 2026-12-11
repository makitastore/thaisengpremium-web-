"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";

export function ProductBuyBox({ product }: { product: Product }) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const complete = product.options.every((o) => selected[o.name]);

  return (
    <div className="mt-6">
      {product.options.map((o) => (
        <div key={o.name} className="mb-4 flex flex-wrap items-center gap-4">
          <label htmlFor={`opt-${o.name}`} className="w-16 font-heading font-medium text-ink">
            {o.name}
          </label>
          <select
            id={`opt-${o.name}`}
            value={selected[o.name] ?? ""}
            onChange={(e) => setSelected((s) => ({ ...s, [o.name]: e.target.value }))}
            className="min-w-[220px] border border-[#ccc] px-3 py-2"
          >
            <option value="">Choose an option</option>
            {o.values.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      ))}
      {product.options.length > 0 && Object.keys(selected).some((k) => selected[k]) && (
        <button type="button" className="mb-4 text-sm text-muted underline" onClick={() => setSelected({})}>
          Clear
        </button>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="qty">
          {product.name} quantity
        </label>
        <input
          id="qty"
          type="number"
          min={1}
          max={9999}
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
          className="h-[44px] w-20 border border-[#ccc] px-2 text-center"
        />
        <AddToCartButton product={product} qty={qty} options={selected} disabled={!complete} className="btn h-[44px] px-8" />
      </div>
      <p className="mt-2 text-xs text-muted">Quantity is in cartons{product.qtyPerCarton ? ` (${product.qtyPerCarton} pcs per carton)` : ""}.</p>
    </div>
  );
}
