import { Suspense } from "react";
import type { Metadata } from "next";
import { PageTitle } from "@/components/Breadcrumb";
import { ConfirmationForm } from "./ConfirmationForm";

export const metadata: Metadata = { title: "Order Confirmation" };

export default function ConfirmationPage() {
  return (
    <>
      <PageTitle
        title="Order Confirmation"
        crumbs={[{ label: "Order Confirmation" }]}
        subtitle="To complete the process of confirming your order, fill in the form below with all of the details required."
      />
      <div className="container-site max-w-3xl py-12">
        <Suspense fallback={<div className="h-60" />}>
          <ConfirmationForm />
        </Suspense>
      </div>
    </>
  );
}
