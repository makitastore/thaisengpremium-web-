import { Suspense } from "react";
import type { Metadata } from "next";
import { PageTitle } from "@/components/Breadcrumb";
import { PaymentForm } from "./PaymentForm";

export const metadata: Metadata = { title: "Payment Confirmation" };

export default function PaymentConfirmationPage() {
  return (
    <>
      <PageTitle
        title="Confirmation of Payment"
        crumbs={[{ label: "Payment Confirmation" }]}
        subtitle="Please upload a copy of your proof of payment or transfer below."
      />
      <div className="container-site max-w-3xl py-12">
        <Suspense fallback={<div className="h-60" />}>
          <PaymentForm />
        </Suspense>
      </div>
    </>
  );
}
