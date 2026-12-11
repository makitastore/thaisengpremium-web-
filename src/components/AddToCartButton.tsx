"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { useStore } from "./StoreProvider";

export function AddToCartButton({
  product,
  qty = 1,
  options = {},
  disabled,
  className = "btn text-[15px]",
}: {
  product: Product;
  qty?: number;
  options?: Record<string, string>;
  disabled?: boolean;
  className?: string;
}) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled={disabled}
        className={className}
        onClick={() => {
          addToCart({
            productId: product.id,
            slug: product.slug,
            sku: product.sku,
            name: product.name,
            image: product.images[0]?.src ?? null,
            cartonPrice: product.cartonPrice,
            cbm: product.cbm,
            weightKg: product.weightKg,
            options,
            qty,
          });
          setAdded(true);
        }}
      >
        Add to cart
      </button>
      {added && (
        <Link href="/cart" className="text-sm text-brand underline">
          View cart
        </Link>
      )}
    </span>
  );
}
