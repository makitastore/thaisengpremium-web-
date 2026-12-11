"use client";

import { useState } from "react";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function CategoryTabs({
  tabs,
}: {
  tabs: { category: Category; products: Product[] }[];
}) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex flex-wrap justify-center gap-2 border-b border-line">
        {tabs.map((t, idx) => (
          <button
            key={t.category.slug}
            role="tab"
            aria-selected={idx === active}
            onClick={() => setActive(idx)}
            className={`-mb-px border-b-2 px-6 py-3 font-heading text-[16px] transition-colors ${
              idx === active ? "border-accent text-accent" : "border-transparent text-ink hover:text-accent"
            }`}
          >
            {t.category.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-10">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {tabs[active].products.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
