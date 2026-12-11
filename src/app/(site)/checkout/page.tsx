import type { Metadata } from "next";
import { PageTitle } from "@/components/Breadcrumb";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <>
      <PageTitle title="Checkout" crumbs={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <div className="container-site py-10">
        <CheckoutForm />
      </div>
    </>
  );
}
