import { notFound } from "next/navigation";
import { commerce, PAGE_SIZE } from "@/lib/commerce";
import { ShopPageView } from "@/components/ShopPageView";

export async function generateStaticParams() {
  const products = await commerce.listProducts();
  const pages = Math.ceil(products.length / PAGE_SIZE);
  return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ n: String(i + 2) }));
}

export default async function ShopPaged({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const page = Number(n);
  const products = await commerce.listProducts();
  if (!Number.isInteger(page) || page < 2 || page > Math.ceil(products.length / PAGE_SIZE)) notFound();
  return <ShopPageView page={page} />;
}
