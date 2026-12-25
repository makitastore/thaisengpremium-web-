"use client";

import { useSearchParams } from "next/navigation";
import { PageTitle } from "@/components/Breadcrumb";
import { ProductGrid } from "@/components/ProductCard";
import type { Product } from "@/lib/types";

export function SearchResults({ products }: { products: Product[] }) {
  const q = (useSearchParams().get("s") ?? "").trim();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = terms.length
    ? products.filter((p) => {
        const hay = `${p.name} ${p.sku} ${p.categories.join(" ")} ${p.material ?? ""}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
    : [];
  return (
    <>
      <PageTitle title={q ? `Search results: “${q}”` : "Search"} crumbs={[{ label: "Search" }]} />
      <div className="container-site py-12">
        {hits.length === 0 ? (
          <p className="text-center text-[17px] text-muted">No products were found matching your selection.</p>
        ) : (
          <ProductGrid products={hits} />
        )}
      </div>
    </>
  );
}
