"use client";

import { useState } from "react";
import type { Category, Product } from "@/lib/types";
import { ProductGrid } from "./ProductCard";

/** "Our Products" pill tabs: active pill filled red, others outlined. */
export function CategoryTabs({ tabs }: { tabs: { category: Category; products: Product[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex flex-wrap justify-center gap-6 lg:gap-14">
        {tabs.map((t, idx) => (
          <button
            key={t.category.slug}
            role="tab"
            aria-selected={idx === active}
            onClick={() => setActive(idx)}
            className={`rounded-full border-2 px-6 py-2 text-[18px] transition-colors lg:text-[20px] ${
              idx === active ? "border-accent bg-accent text-white" : "border-[#777] text-text hover:border-accent hover:text-accent"
            }`}
          >
            {t.category.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-14">
        <ProductGrid products={tabs[active].products.slice(0, 9)} />
      </div>
    </div>
  );
}
