import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/Breadcrumb";
import { Steps } from "@/components/Steps";
import { terms } from "@/lib/config";
import { money } from "@/lib/format";

export const metadata: Metadata = { title: "Shipping Information" };

export default function ShippingPage() {
  return (
    <>
      <PageTitle title="Ordering and Shipping Process" crumbs={[{ label: "Shipping Information" }]} />
      <div className="container-site grid gap-12 py-12 lg:grid-cols-[1fr_340px]">
        <Steps
          steps={[
            {
              title: "Receive a quotation",
              body: "Add the items to your cart and you will automatically receive a quotation for your order.",
            },
            {
              title: "Confirm an order",
              body: (
                <>
                  Review the quotation and, if you agree to the pricing and terms, confirm your order and submit a purchase order (PO) if you
                  need on the <Link className="text-brand underline" href="/confirmation">PO Confirmation</Link> page.
                  <br />
                  <em>* The PO has to contain the same details as the quotation, and it serves as a legal contract between the customer and us.</em>
                </>
              ),
            },
            {
              title: "Receive a Proforma Invoice",
              body: "After we receive the order confirmation, we prepare a Proforma Invoice (PI) and send it to your e-mail. At this point the order is complete and we proceed with the shipping process.",
            },
            {
              title: "Receive the shipping documents",
              body: "After shipping we will send you the shipping documents by e-mail: Invoice, Packing List, Bill of Lading and Shipping Schedule.",
            },
            {
              title: "Payment",
              body: (
                <>
                  Please remit the amount to our bank account within {terms.paymentDays} days from the date of the issued Bill of Lading. If
                  necessary, please upload the remittance details or bank slip from the{" "}
                  <Link className="text-brand underline" href="/payment-confirmation">Payment Confirmation</Link> page. An e-mail reminder will be
                  sent automatically one week before the due date.
                </>
              ),
            },
            {
              title: "Remarks",
              body: (
                <ul className="list-disc space-y-1 pl-5">
                  <li>Price: FOB Thailand</li>
                  <li>Payment: T.T. remittance within {terms.paymentDays} days after B/L date</li>
                  <li>
                    Handling fee: {money(terms.handlingFee)} will be charged for purchases under {money(terms.handlingFeeThreshold)}.
                  </li>
                </ul>
              ),
            },
          ]}
        />
        <aside className="h-fit bg-soft p-6">
          <h2 className="text-xl font-normal">Quick links</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <Link className="text-brand underline" href="/shop">Browse products</Link>
            </li>
            <li>
              <Link className="text-brand underline" href="/confirmation">PO Confirmation</Link>
            </li>
            <li>
              <Link className="text-brand underline" href="/payment-confirmation">Payment Confirmation</Link>
            </li>
            <li>
              <Link className="text-brand underline" href="/sample">Sample Orders</Link>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
