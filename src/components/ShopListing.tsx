import Link from "next/link";
import { PageTitle } from "@/components/Breadcrumb";
import { ProductGrid } from "@/components/ProductCard";
import type { Category, Product } from "@/lib/types";

export function ShopListing({
  title,
  crumbs,
  products,
  categories,
  activeCategory,
  page,
  pageCount,
  basePath,
}: {
  title: string;
  crumbs: { label: string; href?: string }[];
  products: Product[];
  categories: Category[];
  activeCategory: string;
  page: number;
  pageCount: number;
  basePath: string;
}) {
  const pageHref = (n: number) => (n === 1 ? basePath : `${basePath}/page/${n}`);
  return (
    <>
      <PageTitle title={title} crumbs={crumbs} />
      <div className="container-site py-10">
        <nav className="mb-10 flex flex-wrap gap-2" aria-label="Categories">
          {categories.map((c) => {
            const href = c.slug === "all" ? "/shop" : `/product-category/${c.slug}`;
            const active = c.slug === activeCategory;
            return (
              <Link
                key={c.slug}
                href={href}
                className={`rounded-full border px-4 py-1.5 font-heading text-[14px] transition-colors ${
                  active ? "border-accent bg-accent text-white" : "border-line text-ink hover:border-accent hover:text-accent"
                }`}
              >
                {c.name} <span className={active ? "text-white/80" : "text-muted"}>({c.count})</span>
              </Link>
            );
          })}
        </nav>
        {products.length === 0 ? (
          <p className="text-muted">No products were found matching your selection.</p>
        ) : (
          <ProductGrid products={products} />
        )}
        {pageCount > 1 && (
          <nav className="mt-14 flex justify-center gap-2" aria-label="Pagination">
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={pageHref(n)}
                aria-current={n === page ? "page" : undefined}
                className={`flex h-10 w-10 items-center justify-center border font-heading ${
                  n === page ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink"
                }`}
              >
                {n}
              </Link>
            ))}
            {page < pageCount && (
              <Link href={pageHref(page + 1)} className="flex h-10 w-10 items-center justify-center border border-line hover:border-ink" aria-label="Next page">
                →
              </Link>
            )}
          </nav>
        )}
      </div>
    </>
  );
}
