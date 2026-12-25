import Image from "next/image";
import Link from "next/link";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";
import { BagIcon } from "./Icons";

const iconBtn =
  "absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-text shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-colors hover:bg-accent hover:text-white";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images[0];
  const hasOptions = product.options.length > 0;
  const href = `/product/${product.slug}`;
  return (
    <div className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-[#f6f6f6]">
        <Link href={href} className="absolute inset-0" aria-label={product.name}>
          {img && (
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 370px, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </Link>
        {product.categories.includes("new") && (
          <span className="pointer-events-none absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#222] text-[13px] font-medium text-white">
            NEW
          </span>
        )}
        {hasOptions ? (
          <Link href={href} className={iconBtn} aria-label={`Select options for ${product.name}`} title="Select options">
            <BagIcon />
          </Link>
        ) : (
          <AddToCartButton product={product} className={iconBtn}>
            <BagIcon />
            <span className="sr-only">Add {product.name} to cart</span>
          </AddToCartButton>
        )}
      </div>
      <h2 className="mt-5 text-[18px] font-normal leading-snug text-text lg:text-[19px]">
        <Link href={href} className="hover:text-accent">
          {product.name}
        </Link>
      </h2>
      <div className="mt-2 text-[17px] text-muted">{money(product.cartonPrice)}</div>
    </div>
  );
}

export function ProductGrid({ products, cols = 3 }: { products: Product[]; cols?: 3 | 4 }) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:gap-x-[30px] ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
