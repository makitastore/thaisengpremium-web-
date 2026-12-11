import catalog from "@/data/catalog.json";
import type { Category, Product } from "@/lib/types";
import type { CommerceProvider } from "./index";

const products = catalog.products as unknown as Product[];
const categories = catalog.categories as Category[];

export const mockProvider: CommerceProvider = {
  async listProducts() {
    return products;
  },
  async getProduct(slug) {
    return products.find((p) => p.slug === slug) ?? null;
  },
  async listCategories() {
    return categories;
  },
};
