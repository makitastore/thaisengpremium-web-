import { Suspense } from "react";
import type { Metadata } from "next";
import { PageTitle } from "@/components/Breadcrumb";
import { OrderReceived } from "./OrderReceived";

export const metadata: Metadata = { title: "Quotation issued" };


export default function OrderReceivedPage() {
  return (
    <>
      <PageTitle title="Quotation issued" crumbs={[{ label: "Checkout", href: "/checkout" }, { label: "Quotation issued" }]} />
      <div className="container-site py-10">
        <Suspense fallback={<div className="h-40" />}>
          <OrderReceived />
        </Suspense>
      </div>
    </>
  );
}
