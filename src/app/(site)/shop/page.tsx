import type { Metadata } from "next";
import { ShopPageView } from "@/components/ShopPageView";

export const metadata: Metadata = { title: "Products" };

export default function ShopPage() {
  return <ShopPageView page={1} />;
}
