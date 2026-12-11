import { ShopListing } from "@/components/ShopListing";
import { commerce, PAGE_SIZE } from "@/lib/commerce";

export async function ShopPageView({ page }: { page: number }) {
  const [products, categories] = await Promise.all([commerce.listProducts(), commerce.listCategories()]);
  const pageCount = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  return (
    <ShopListing
      title="Products"
      crumbs={[{ label: "Products" }]}
      products={products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)}
      categories={categories}
      activeCategory="all"
      page={page}
      pageCount={pageCount}
      basePath="/shop"
    />
  );
}
