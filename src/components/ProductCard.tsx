import Image from "next/image";
import Link from "next/link";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images[0];
  const hasOptions = product.options.length > 0;
  return (
    <div className="group flex flex-col">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-soft">
        {img && (
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width: 1024px) 280px, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.categories.includes("new") && (
          <span className="absolute left-3 top-3 bg-accent px-2 py-0.5 font-heading text-[11px] uppercase tracking-wider text-white">
            New
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <h2 className="font-heading text-[16px] font-normal leading-snug text-ink">
          <Link href={`/product/${product.slug}`} className="hover:text-accent">
            {product.name}
          </Link>
        </h2>
        <div className="mt-1 font-heading text-[16px] text-muted">{money(product.cartonPrice)}</div>
        <div className="mt-3">
          {hasOptions ? (
            <Link href={`/product/${product.slug}`} className="btn text-[15px]">
              Select options
            </Link>
          ) : (
            <AddToCartButton product={product} />
          )}
        </div>
        {hasOptions && (
          <span className="sr-only">
            This product has multiple variants. The options may be chosen on the product page
          </span>
        )}
      </div>
    </div>
  );
}

export function ProductGrid({ products, cols = 4 }: { products: Product[]; cols?: 3 | 4 }) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
