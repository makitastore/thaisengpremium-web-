import { Suspense } from "react";
import type { Metadata } from "next";
import { commerce } from "@/lib/commerce";
import { SearchResults } from "./SearchResults";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage() {
  const products = await commerce.listProducts();
  return (
    <Suspense fallback={<div className="h-60" />}>
      <SearchResults products={products} />
    </Suspense>
  );
}
