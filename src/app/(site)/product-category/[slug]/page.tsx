import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopListing } from "@/components/ShopListing";
import { commerce, productsInCategory } from "@/lib/commerce";

export async function generateStaticParams() {
  const cats = await commerce.listCategories();
  return cats.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = (await commerce.listCategories()).find((c) => c.slug === slug);
  return { title: cat?.name ?? "Products" };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categories = await commerce.listCategories();
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const products = await productsInCategory(slug);
  return (
    <ShopListing
      title={cat.name}
      crumbs={[{ label: "Products", href: "/shop" }, { label: cat.name }]}
      products={products}
      categories={categories}
      activeCategory={slug}
      page={1}
      pageCount={1}
      basePath={`/product-category/${slug}`}
    />
  );
}
