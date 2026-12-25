"use client";

import type { Product } from "@/lib/types";
import { useStore } from "./StoreProvider";

export function AddToCartButton({
  product,
  qty = 1,
  options = {},
  disabled,
  className = "btn text-[15px]",
  children = "Add to cart",
}: {
  product: Product;
  qty?: number;
  options?: Record<string, string>;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const { addToCart, setMiniCartOpen } = useStore();

  return (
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
        setMiniCartOpen(true);
      }}
    >
      {children}
    </button>
  );
}
