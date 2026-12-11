import type { Category, Product } from "@/lib/types";
import { mockProvider } from "./mock";

/**
 * Everything the storefront needs from the back office.
 *
 * Today this is backed by `mockProvider` (catalog exported from the old
 * WooCommerce site). A `businessCentralProvider` will implement the same
 * interface against the Business Central API v2.0 (items, salesQuotes,
 * salesOrders, salesInvoices) without the pages having to change.
 */
export interface CommerceProvider {
  listProducts(): Promise<Product[]>;
  getProduct(slug: string): Promise<Product | null>;
  listCategories(): Promise<Category[]>;
}

export const commerce: CommerceProvider = mockProvider;

export const PAGE_SIZE = 12;

export async function productsInCategory(slug: string) {
  const all = await commerce.listProducts();
  return slug === "all" ? all : all.filter((p) => p.categories.includes(slug));
}

export async function relatedProducts(product: Product, limit = 4) {
  const all = await commerce.listProducts();
  const main = product.categories.find((c) => c !== "all" && c !== "new");
  const same = all.filter(
    (p) => p.id !== product.id && (!main || p.categories.includes(main)),
  );
  const rest = all.filter((p) => p.id !== product.id && !same.includes(p));
  return [...same, ...rest].slice(0, limit);
}
