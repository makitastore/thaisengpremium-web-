"use client";

import Image from "next/image";
import { useState } from "react";
import { money, splitMoney } from "@/lib/format";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";
import { CartIcon, SizeChartIcon } from "./Icons";

export function ProductBuyBox({ product, showSizeChart }: { product: Product; showSizeChart: boolean }) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const [chart, setChart] = useState(false);
  const complete = product.options.every((o) => selected[o.name]);
  const any = Object.values(selected).some(Boolean);
  const [cur, amount] = splitMoney(product.cartonPrice);

  return (
    <div className="mt-6">
      {product.options.map((o, i) => (
        <div key={o.name} className="mb-4 flex flex-wrap items-center gap-3">
          <span className="mr-3 w-12 text-[17px] font-medium text-text">{o.name}</span>
          {o.values.map((v) => {
            const on = selected[o.name] === v;
            return (
              <button
                key={v}
                type="button"
                aria-pressed={on}
                onClick={() => setSelected((s) => ({ ...s, [o.name]: on ? "" : v }))}
                className={`min-w-[42px] border px-3 py-1.5 text-[15px] transition-colors ${
                  on ? "border-text bg-text text-white" : "border-[#555] text-text hover:border-accent hover:text-accent"
                }`}
              >
                {v}
              </button>
            );
          })}
          {i === product.options.length - 1 && any && (
            <button type="button" onClick={() => setSelected({})} className="ml-1 flex items-center gap-1 text-[14px] text-muted hover:text-accent">
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current text-[10px] leading-none">×</span>
              Clear
            </button>
          )}
        </div>
      ))}

      {product.options.length > 0 && (
        <p className="mb-5 mt-6 text-[28px]">
          <span className="text-muted">{cur} </span>
          <span className="font-medium text-accent">{amount}</span>
        </p>
      )}

      <div className="flex flex-wrap items-stretch gap-2.5">
        <div className="flex h-[52px] border border-[#ddd]">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-[30px] text-text hover:bg-soft">
            -
          </button>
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
            className="w-[42px] border-x border-[#ddd] text-center text-[16px] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="w-[30px] bg-[#eee] text-text hover:bg-[#ddd]">
            +
          </button>
        </div>
        <AddToCartButton
          product={product}
          qty={qty}
          options={selected}
          disabled={!complete}
          className="btn h-[52px] min-w-[222px] gap-2 text-[17px]"
        >
          <CartIcon className="h-5 w-5" /> Add To Cart
        </AddToCartButton>
      </div>
      {!complete && product.options.length > 0 && (
        <p className="mt-2 text-[13px] text-muted">Please select {product.options.map((o) => o.name.toLowerCase()).join(" and ")} to add this product to your cart.</p>
      )}

      {showSizeChart && (
        <>
          <button type="button" onClick={() => setChart((c) => !c)} className="mt-8 flex items-center gap-2 text-[17px] font-medium text-text hover:text-accent">
            <SizeChartIcon /> Size Chart
          </button>
          {chart && (
            <div
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
              onClick={() => setChart(false)}
              role="dialog"
              aria-label="Size chart"
            >
              <div className="relative w-full max-w-[640px] bg-white p-4">
                <Image src="/images/size-chart-tshirt.webp" alt="T-shirt size chart: length, chest, shoulder and sleeve for M to XXL" width={1000} height={1000} className="h-auto w-full" />
                <button className="absolute right-3 top-2 text-3xl text-text" aria-label="Close size chart">
                  ×
                </button>
              </div>
            </div>
          )}
        </>
      )}
      <span className="sr-only">{money(product.cartonPrice)}</span>
    </div>
  );
}
