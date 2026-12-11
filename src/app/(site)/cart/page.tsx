import type { Metadata } from "next";
import { PageTitle } from "@/components/Breadcrumb";
import { CartView } from "./CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <>
      <PageTitle title="Cart" crumbs={[{ label: "Cart" }]} />
      <div className="container-site py-10">
        <CartView />
      </div>
    </>
  );
}
